import { serializeJsonLd } from "@/lib/structured-data";

export function JsonLd({ data }: Readonly<{ data: Record<string, unknown> }>) {
  // Escaped by serializeJsonLd, so injecting it as raw script text is safe.
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />;
}
