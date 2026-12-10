import { ChevronDown } from "lucide-react";

import type { FaqItem } from "@/lib/services/faq";

interface ServiceFaqProps {
  heading: string;
  items: FaqItem[];
}

/**
 * Server-rendered FAQ using native <details>, so answers are in the HTML that search
 * engines and AI crawlers read, keyboard accessible, and need no client JavaScript.
 */
export default function ServiceFaq({ heading, items }: ServiceFaqProps) {
  if (items.length === 0) return null;

  return (
    <section
      className="section-pad bg-white"
      aria-labelledby="service-faq-heading"
    >
      <div className="container-custom">
        <div className="mb-8 text-center md:mb-12">
          <h2
            id="service-faq-heading"
            className="heading-section text-slate-900"
          >
            {heading}
          </h2>
        </div>

        <div className="mx-auto max-w-3xl divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
          {items.map((item) => (
            <details key={item.question} className="group px-5 sm:px-7">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-5 text-left font-semibold text-slate-900 marker:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 sm:text-lg [&::-webkit-details-marker]:hidden">
                <span>{item.question}</span>
                <ChevronDown
                  aria-hidden
                  className="h-5 w-5 flex-shrink-0 text-slate-400 transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none"
                />
              </summary>
              <p className="pb-5 text-sm leading-relaxed text-slate-600 sm:text-base">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
