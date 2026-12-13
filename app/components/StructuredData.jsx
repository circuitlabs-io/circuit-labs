export function StructuredData() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Circuit Labs",
    url: "https://circuitlabs.io",
    logo: "https://circuitlabs.io/web-app-manifest-512x512.png",
    description:
      "Circuit Labs develops quantum-security technologies, cryptographic protocols, confidential computing solutions and high-performance distributed systems for enterprises and financial institutions.",
    sameAs: [],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
