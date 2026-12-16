import descriptionsJson from '../../portfolios/descriptions.json'

/**
 * The gallery is built from the files in /portfolios at build time:
 *
 *   portfolios/<company>/<Section> - <Screen>.png (or .mp4, .webm, ...)
 *
 * The section is everything before the first "-", and each section gets its own page.
 *
 * Text comes from portfolios/descriptions.json, keyed by "<company>",
 * "<company>/<Section>" or "<company>/<filename without extension>".
 */
export interface Screen {
  key: string
  title: string
  type: 'image' | 'video'
  src: string
  description: string
}

export interface Feature {
  key: string
  name: string
  description: string
  screens: Screen[]
  /** Background colour that identifies the section on its card, tab and page. */
  color: string
}

export interface Company {
  key: string
  description: string
  features: Feature[]
}

const descriptions: Record<string, string> = descriptionsJson
const describe = (key: string) => descriptions[key]?.trim() ?? ''

const colors = ['#b9e6cc', '#ffd077', '#b4dcf8', '#ffbfaa', '#d8caf8']

const files = import.meta.glob<string>(
  '/portfolios/*/*.{png,jpg,jpeg,webp,avif,gif,mp4,webm,mov,PNG,JPG,JPEG,MP4,MOV}',
  { eager: true, query: '?url', import: 'default' },
)

function buildCompanies(): Company[] {
  const companies = new Map<string, Company>()
  const paths = Object.keys(files).sort((a, b) =>
    a.localeCompare(b, 'en', { numeric: true }),
  )

  for (const path of paths) {
    const [, , companyKey, filename] = path.split('/')
    const basename = filename.replace(/\.[^.]+$/, '')
    const dash = basename.indexOf('-')
    const featureName = (dash > 0 ? basename.slice(0, dash) : basename).trim()
    const title = dash > 0 ? basename.slice(dash + 1).trim() : ''

    let company = companies.get(companyKey)
    if (!company) {
      company = { key: companyKey, description: describe(companyKey), features: [] }
      companies.set(companyKey, company)
    }

    const featureKey = `${companyKey}/${featureName}`
    let feature = company.features.find((f) => f.key === featureKey)
    if (!feature) {
      feature = {
        key: featureKey,
        name: featureName,
        description: describe(featureKey),
        screens: [],
        color: '',
      }
      company.features.push(feature)
    }

    const screenKey = `${companyKey}/${basename}`
    feature.screens.push({
      key: screenKey,
      title: title || featureName,
      type: /\.(mp4|webm|mov)$/i.test(filename) ? 'video' : 'image',
      src: files[path],
      // A file with no " - " shares its key with the feature; don't print the text twice.
      description: screenKey === featureKey ? '' : describe(screenKey),
    })
  }

  // The sections with the most to show come first.
  const result = [...companies.values()]
  let n = 0
  for (const company of result) {
    company.features.sort((a, b) => b.screens.length - a.screens.length)
    for (const feature of company.features) feature.color = colors[n++ % colors.length]
  }
  return result
}

export const companies = buildCompanies()

/** Screenshots fanned out at the top of the home page, back to front. */
const heroKeys = [
  'paper.id/Horizon - Workflow Management - Add Approver',
  'paper.id/Horizon - Issue New Card 1',
  'paper.id/Horizon - Activity Management - List',
]
const allScreens = companies.flatMap((c) => c.features.flatMap((f) => f.screens))
export const heroScreens = heroKeys.flatMap((key) => allScreens.filter((s) => s.key === key))

/** Screenshot to use on a section's card, where the first file isn't the best one. */
const coverKeys: Record<string, string> = {
  'paper.id/Horizon': 'paper.id/Horizon - Activity Management - List',
}
export const coverOf = ({ key, screens }: Feature) =>
  screens.find((s) => s.key === coverKeys[key]) ??
  screens.find((s) => s.type === 'image') ??
  screens[0]

/** Link to a section's page. Hash URLs work on any static host without rewrite rules. */
export const featureHref = (feature: Feature) =>
  `#/portfolio/${feature.key.split('/').map(encodeURIComponent).join('/')}`
