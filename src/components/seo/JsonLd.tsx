/**
 * Serialized JSON-LD block. Keys are assembled by the calling page.
 */
export function JsonLd({data}: {data: Record<string, unknown> | Record<string, unknown>[]}) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{__html: JSON.stringify(data)}}
    />
  );
}
