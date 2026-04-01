import { Helmet } from "react-helmet-async";

interface PageHeadProps {
  title: string;
  description: string;
  jsonLd?: Record<string, unknown>;
}

export function PageHead({ title, description, jsonLd }: PageHeadProps) {
  const fullTitle = (title === "Thrive Doctor | Doctor-led Longevity Medicine" || title.includes("| Thrive Doctor") || title.includes("| "))
    ? title
    : `${title} | Thrive Doctor`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      {jsonLd && (
        <script type="application/ld+json">
          {JSON.stringify(jsonLd)}
        </script>
      )}
    </Helmet>
  );
}
