import Script from "next/script";

/**
 * GA4 measurement ID, e.g. `G-XXXXXXXXXX`. Set NEXT_PUBLIC_GA_MEASUREMENT_ID in the
 * Vercel Production environment. Anything that is not a valid GA4 ID renders nothing,
 * so a typo can never inject markup into the page.
 */
const MEASUREMENT_ID = (process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "").trim();
const GA4_ID_PATTERN = /^G-[A-Z0-9]{4,16}$/;

/** Only production deployments report, so previews and local runs never skew the data. */
function isProductionDeployment(): boolean {
  const vercelEnv = process.env.VERCEL_ENV;
  if (vercelEnv) return vercelEnv === "production";
  return process.env.NODE_ENV === "production";
}

export default function GoogleAnalytics() {
  if (!GA4_ID_PATTERN.test(MEASUREMENT_ID) || !isProductionDeployment()) {
    return null;
  }

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${MEASUREMENT_ID}');`}
      </Script>
    </>
  );
}
