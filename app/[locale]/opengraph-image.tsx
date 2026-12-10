import { readFile } from "node:fs/promises";
import path from "node:path";

import { ImageResponse } from "next/og";

import { locales, type Locale } from "@/i18n";

export const alt = "WEB LAUNCH — Digital agency in Prishtina, Kosovo";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

const COPY: Record<Locale, { headline: string; services: string }> = {
  al: {
    headline: "Agjenci digjitale në Prishtinë",
    services: "Faqe interneti · Branding · SEO · Rrjete sociale",
  },
  en: {
    headline: "Digital agency in Prishtina, Kosovo",
    services: "Websites · Branding · SEO · Social media",
  },
  de: {
    headline: "Digitalagentur in Prishtina, Kosovo",
    services: "Websites · Branding · SEO · Social Media",
  },
  fr: {
    headline: "Agence digitale à Prishtina, Kosovo",
    services: "Sites web · Branding · SEO · Réseaux sociaux",
  },
  it: {
    headline: "Agenzia digitale a Prishtina, Kosovo",
    services: "Siti web · Branding · SEO · Social media",
  },
  tr: {
    headline: "Priştine, Kosova’da dijital ajans",
    services: "Web siteleri · Marka · SEO · Sosyal medya",
  },
  es: {
    headline: "Agencia digital en Prishtina, Kosovo",
    services: "Sitios web · Branding · SEO · Redes sociales",
  },
};

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const copy = COPY[locale as Locale] ?? COPY.en;

  const logo = await readFile(
    path.join(process.cwd(), "public/assets/logo-white.png"),
  );
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 80px",
        backgroundColor: "#030a1c",
        backgroundImage:
          "radial-gradient(circle at 85% 15%, rgba(37,99,235,0.35), transparent 45%), radial-gradient(circle at 10% 110%, rgba(37,99,235,0.18), transparent 40%)",
        color: "#ffffff",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={logoSrc} width={360} height={99} alt="" />

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            fontSize: 68,
            fontWeight: 700,
            lineHeight: 1.08,
            letterSpacing: -1.5,
          }}
        >
          {copy.headline}
        </div>
        <div style={{ marginTop: 24, fontSize: 32, color: "#93b4ff" }}>
          {copy.services}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: 26,
          color: "#94a3b8",
          borderTop: "1px solid rgba(148,163,184,0.25)",
          paddingTop: 28,
        }}
      >
        <span>www.weblaunchworks.com</span>
        <span>Prishtinë · Kosovë</span>
      </div>
    </div>,
    size,
  );
}
