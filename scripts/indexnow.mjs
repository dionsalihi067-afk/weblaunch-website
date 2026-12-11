#!/usr/bin/env node
/**
 * Submits every URL in the production sitemap to IndexNow (Bing, Yandex, Seznam, Naver…),
 * which also feeds Bing-backed AI search such as ChatGPT search and Copilot.
 *
 * Run after a production deploy:  npm run indexnow
 * The key file must be live at https://www.weblaunchworks.com/<KEY>.txt (public/<KEY>.txt).
 */
const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.weblaunchworks.com').replace(/\/+$/, '');
const KEY = '212ca2384acf4298b639e68ee37d1da6';
const KEY_LOCATION = `${SITE_URL}/${KEY}.txt`;

async function main() {
  const keyRes = await fetch(KEY_LOCATION);
  const keyBody = (await keyRes.text()).trim();
  if (keyRes.status !== 200 || keyBody !== KEY) {
    throw new Error(`Key file not live at ${KEY_LOCATION} (status ${keyRes.status}). Deploy first.`);
  }

  const sitemap = await (await fetch(`${SITE_URL}/sitemap.xml`)).text();
  const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  if (urlList.length === 0) throw new Error('Sitemap contains no URLs');

  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: new URL(SITE_URL).host, key: KEY, keyLocation: KEY_LOCATION, urlList }),
  });

  // 200 = accepted, 202 = accepted, key validation pending. Anything else is a failure.
  if (res.status !== 200 && res.status !== 202) {
    throw new Error(`IndexNow rejected submission: ${res.status} ${await res.text()}`);
  }
  console.log(`IndexNow: submitted ${urlList.length} URLs (status ${res.status}).`);
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
