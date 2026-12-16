/** Missing text shows a reminder while developing and nothing in the built site. */
export function Description({ text, id }: { text: string; id: string }) {
  if (text) return <p className="description">{text}</p>
  if (import.meta.env.DEV) {
    return (
      <p className="description description-missing">
        Add a description for “{id}” in portfolios/descriptions.json
      </p>
    )
  }
  return null
}
