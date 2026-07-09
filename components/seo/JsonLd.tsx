interface JsonLdProps {
  /** One or more schema.org objects to embed as JSON-LD. */
  data: Record<string, unknown> | Record<string, unknown>[];
}

/**
 * Renders schema.org structured data. Server component — the JSON is
 * serialised at render time with no client cost.
 */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      // Structured data is developer-authored, not user input.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
