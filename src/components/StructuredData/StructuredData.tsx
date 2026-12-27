import { copy } from '@/content/copy';
import { firm } from '@/content/firm';
import { isPlaceholder, isVisible } from '@/lib/visible';

/** schema.org LegalService. Only approved, real values are published. */
export function legalService(entry = firm, origin = process.env.NEXT_PUBLIC_SITE_URL) {
  const approved = isVisible(entry, false);
  const real = (value: string) => (approved && value && !isPlaceholder(value) ? value : undefined);
  return {
    '@context': 'https://schema.org',
    '@type': 'LegalService',
    name: copy.brand.name,
    url: origin || undefined,
    description: copy.home.practice,
    address: { '@type': 'PostalAddress', streetAddress: real(entry.address), addressLocality: 'Mumbai', addressRegion: 'Maharashtra', addressCountry: 'IN' },
    telephone: real(entry.telephone),
    email: real(entry.email),
    founder: real(entry.founder.name) ? { '@type': 'Person', name: entry.founder.name } : undefined,
  };
}

export function StructuredData() {
  // "<" is escaped so that no value can close the script element.
  const json = JSON.stringify(legalService()).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
