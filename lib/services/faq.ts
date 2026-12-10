import type { Locale } from "@/i18n";
import { BUSINESS } from "@/lib/seo/site";

export type FaqItem = { question: string; answer: string };

type ServiceContent = {
  name: string;
  included: string[];
  idealFor: { type: string; description: string }[];
  steps: { title: string }[];
};

type FaqCopy = {
  heading: string;
  included: (service: string) => string;
  idealFor: (service: string) => string;
  process: (service: string) => string;
  start: string;
  startAnswer: string;
  andMore: string;
};

const contact = `${BUSINESS.email}, WhatsApp ${BUSINESS.telephone}`;

/**
 * Question templates per locale. Every answer is assembled from content the service
 * page already shows (included features, ideal clients, process steps), so the FAQ
 * never states anything the site does not already say.
 */
const COPY: Record<Locale, FaqCopy> = {
  al: {
    heading: "Pyetje të Shpeshta",
    included: (s) => `Çfarë përfshin shërbimi „${s}”?`,
    idealFor: (s) => `Për kë është i përshtatshëm shërbimi „${s}”?`,
    process: (s) => `Si funksionon procesi për „${s}”?`,
    start: "Si mund të filloj me WEB LAUNCH?",
    startAnswer: `Plotësoni formularin e kontaktit në faqe ose na shkruani (${contact}). WEB LAUNCH është agjenci digjitale në Prishtinë, Kosovë, dhe punon me biznese në Kosovë dhe jashtë saj.`,
    andMore: "dhe opsione shtesë sipas nevojës",
  },
  en: {
    heading: "Frequently Asked Questions",
    included: (s) => `What is included in ${s}?`,
    idealFor: (s) => `Who is ${s} for?`,
    process: (s) => `How does the ${s} process work?`,
    start: "How do I get started with WEB LAUNCH?",
    startAnswer: `Fill in the contact form on this site or reach us directly (${contact}). WEB LAUNCH is a digital agency based in Prishtina, Kosovo, working with businesses in Kosovo and abroad.`,
    andMore: "plus additional options as needed",
  },
  de: {
    heading: "Häufige Fragen",
    included: (s) => `Was ist in „${s}“ enthalten?`,
    idealFor: (s) => `Für wen eignet sich „${s}“?`,
    process: (s) => `Wie läuft „${s}“ ab?`,
    start: "Wie starte ich mit WEB LAUNCH?",
    startAnswer: `Füllen Sie das Kontaktformular aus oder schreiben Sie uns direkt (${contact}). WEB LAUNCH ist eine Digitalagentur mit Sitz in Prishtina, Kosovo, und arbeitet mit Unternehmen im Kosovo und international.`,
    andMore: "sowie weitere Optionen nach Bedarf",
  },
  fr: {
    heading: "Questions fréquentes",
    included: (s) => `Que comprend « ${s} » ?`,
    idealFor: (s) => `À qui s’adresse « ${s} » ?`,
    process: (s) => `Comment se déroule « ${s} » ?`,
    start: "Comment commencer avec WEB LAUNCH ?",
    startAnswer: `Remplissez le formulaire de contact ou écrivez-nous directement (${contact}). WEB LAUNCH est une agence digitale basée à Prishtina, au Kosovo, qui travaille avec des entreprises au Kosovo et à l’international.`,
    andMore: "ainsi que des options supplémentaires selon vos besoins",
  },
  it: {
    heading: "Domande frequenti",
    included: (s) => `Cosa include «${s}»?`,
    idealFor: (s) => `A chi è rivolto «${s}»?`,
    process: (s) => `Come funziona il processo di «${s}»?`,
    start: "Come posso iniziare con WEB LAUNCH?",
    startAnswer: `Compila il modulo di contatto o scrivici direttamente (${contact}). WEB LAUNCH è un’agenzia digitale con sede a Prishtina, in Kosovo, che lavora con aziende in Kosovo e all’estero.`,
    andMore: "più opzioni aggiuntive in base alle esigenze",
  },
  tr: {
    heading: "Sıkça Sorulan Sorular",
    included: (s) => `“${s}” hizmetine neler dahil?`,
    idealFor: (s) => `“${s}” kimler için uygun?`,
    process: (s) => `“${s}” süreci nasıl işliyor?`,
    start: "WEB LAUNCH ile nasıl başlarım?",
    startAnswer: `İletişim formunu doldurun veya bize doğrudan yazın (${contact}). WEB LAUNCH, Priştine, Kosova merkezli bir dijital ajanstır ve Kosova’da ve yurt dışında işletmelerle çalışır.`,
    andMore: "ve ihtiyaca göre ek seçenekler",
  },
  es: {
    heading: "Preguntas frecuentes",
    included: (s) => `¿Qué incluye «${s}»?`,
    idealFor: (s) => `¿Para quién es «${s}»?`,
    process: (s) => `¿Cómo funciona el proceso de «${s}»?`,
    start: "¿Cómo empiezo con WEB LAUNCH?",
    startAnswer: `Completa el formulario de contacto o escríbenos directamente (${contact}). WEB LAUNCH es una agencia digital con sede en Prishtina, Kosovo, que trabaja con empresas en Kosovo y en el extranjero.`,
    andMore: "además de opciones adicionales según sea necesario",
  },
};

const MAX_LISTED = 6;

function listSentence(items: string[], andMore: string): string {
  const shown = items.slice(0, MAX_LISTED);
  const rest = items.length > MAX_LISTED ? `, ${andMore}` : "";
  return `${shown.join(", ")}${rest}.`;
}

export function getFaqHeading(locale: string): string {
  return (COPY[locale as Locale] ?? COPY.en).heading;
}

export function buildServiceFaq(
  locale: string,
  content: ServiceContent,
): FaqItem[] {
  const copy = COPY[locale as Locale] ?? COPY.en;
  const items: FaqItem[] = [];

  if (content.included.length > 0) {
    items.push({
      question: copy.included(content.name),
      answer: listSentence(content.included, copy.andMore),
    });
  }

  if (content.idealFor.length > 0) {
    items.push({
      question: copy.idealFor(content.name),
      answer: content.idealFor
        .map((c) => `${c.type}: ${c.description}`)
        .join(" "),
    });
  }

  if (content.steps.length > 0) {
    items.push({
      question: copy.process(content.name),
      answer: content.steps
        .map((step, i) => `${i + 1}. ${step.title}`)
        .join(" · "),
    });
  }

  items.push({ question: copy.start, answer: copy.startAnswer });

  return items;
}
