import { localizedUrl } from '@/lib/seo/alternates';
import {
  BUSINESS,
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
  localeLanguageTag,
} from '@/lib/seo/site';

const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

type JsonLdNode = Record<string, unknown>;

/** Organization + WebSite graph, rendered once per page from the locale layout. */
export function buildSiteGraph(locale: string): JsonLdNode {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfessionalService',
        '@id': ORGANIZATION_ID,
        name: SITE_NAME,
        alternateName: 'WebLaunch',
        description:
          'WEB LAUNCH is a digital agency based in Prishtina, Kosovo, offering website development, logo and branding, SEO, Google Business Profile optimization, social media management, Facebook and Instagram advertising, business email, landing pages, website maintenance and AI assistants for businesses.',
        url: SITE_URL,
        knowsAbout: [
          'Website development',
          'Logo design and branding',
          'Search engine optimization',
          'Google Business Profile optimization',
          'Social media management',
          'Facebook and Instagram advertising',
          'Landing pages',
          'AI chat assistants',
        ],
        logo: absoluteUrl(BUSINESS.logoPath),
        image: absoluteUrl(BUSINESS.logoPath),
        email: BUSINESS.email,
        telephone: BUSINESS.telephone,
        sameAs: [BUSINESS.instagramUrl],
        address: {
          '@type': 'PostalAddress',
          addressLocality: BUSINESS.locality,
          postalCode: BUSINESS.postalCode,
          addressCountry: BUSINESS.countryCode,
        },
        areaServed: { '@type': 'Country', name: 'Kosovo' },
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'customer service',
          email: BUSINESS.email,
          telephone: BUSINESS.telephone,
          availableLanguage: ['sq', 'en', 'de', 'fr', 'it', 'tr', 'es'],
        },
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        name: SITE_NAME,
        url: SITE_URL,
        inLanguage: localeLanguageTag(locale),
        publisher: { '@id': ORGANIZATION_ID },
      },
    ],
  };
}

export function buildServiceGraph({
  locale,
  serviceId,
  name,
  description,
  homeLabel,
  servicesLabel,
}: {
  locale: string;
  serviceId: string;
  name: string;
  description: string;
  homeLabel: string;
  servicesLabel: string;
}): JsonLdNode {
  const url = localizedUrl(locale, `/services/${serviceId}`);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name,
        description,
        url,
        serviceType: name,
        inLanguage: localeLanguageTag(locale),
        provider: { '@id': ORGANIZATION_ID },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: homeLabel,
            item: localizedUrl(locale),
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: servicesLabel,
            item: localizedUrl(locale, '/services'),
          },
          {
            '@type': 'ListItem',
            position: 3,
            name,
            item: url,
          },
        ],
      },
    ],
  };
}

/** FAQPage graph mirroring the FAQ that is visibly rendered on the page. */
export function buildFaqGraph(items: { question: string; answer: string }[]): JsonLdNode {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}

/** Serializes JSON-LD safely for inline <script> (prevents `</script>` breakout). */
export function serializeJsonLd(data: JsonLdNode): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
