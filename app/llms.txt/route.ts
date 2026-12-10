import en from '@/messages/en.json';
import { localizedUrl } from '@/lib/seo/alternates';
import { BUSINESS, SITE_NAME, SITE_URL } from '@/lib/seo/site';
import { allServiceIds } from '@/lib/services/serviceData';

export const dynamic = 'force-static';

type ServiceMeta = Record<string, { title: string; description: string }>;

/**
 * llms.txt (https://llmstxt.org): a plain-text summary that AI assistants can read to
 * describe the agency and link to the right pages. Built from the same content as the site.
 */
export function GET() {
  const meta = en.services.meta as ServiceMeta;

  const services = allServiceIds
    .filter((id) => meta[id])
    .map((id) => {
      const name = meta[id].title.split('|')[0].trim();
      return `- [${name}](${localizedUrl('en', `/services/${id}`)}): ${meta[id].description} (Albanian: ${localizedUrl('al', `/services/${id}`)})`;
    })
    .join('\n');

  const body = `# ${SITE_NAME}

> ${SITE_NAME} (WebLaunch) is a digital agency based in ${BUSINESS.locality}, Kosovo. It builds websites, logos and brand identities, and provides SEO, Google Business Profile optimization, social media management, Facebook and Instagram advertising and AI assistants for businesses in Kosovo and abroad. The site is available in Albanian, English, German, French, Italian, Turkish and Spanish.

- Website: ${SITE_URL}
- Email: ${BUSINESS.email}
- Phone / WhatsApp: ${BUSINESS.telephone}
- Instagram: ${BUSINESS.instagramUrl}

## Services

${services}

## Company

- [About](${localizedUrl('en', '/about')})
- [Portfolio](${localizedUrl('en', '/portfolio')})
- [Process](${localizedUrl('en', '/process')})
- [Contact](${localizedUrl('en', '/contact')})
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
