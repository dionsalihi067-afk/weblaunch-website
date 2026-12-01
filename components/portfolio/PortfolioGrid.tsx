"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { clsx } from "clsx";
import Reveal from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import ProjectPreview from "@/components/portfolio/ProjectPreview";
import {
  portfolioProjects,
  type PortfolioProject,
} from "@/lib/portfolio/projects";

function StatusBadge({ status }: { status: PortfolioProject["status"] }) {
  const t = useTranslations("portfolio.status");
  const live = status === "live";

  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.08em]",
        live
          ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/80"
          : "bg-slate-100 text-slate-600 ring-1 ring-slate-200/80",
      )}
    >
      <span
        className={clsx(
          "h-1.5 w-1.5 rounded-full",
          live ? "bg-emerald-500" : "bg-slate-400",
        )}
        aria-hidden
      />
      {t(status)}
    </span>
  );
}

function ProjectCard({
  project,
  priority,
}: {
  project: PortfolioProject;
  priority: boolean;
}) {
  const t = useTranslations("portfolio");
  const [active, setActive] = useState(false);
  const title = t(`projects.${project.id}.title`);

  return (
    <article
      className="group flex h-full flex-col"
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      onFocus={() => setActive(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setActive(false);
        }
      }}
    >
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={-1}
        aria-hidden
        className="relative block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1"
      >
        <div
          className="pointer-events-none absolute -inset-x-6 -bottom-6 top-8 -z-10 rounded-[2rem] opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-25"
          style={{ backgroundColor: project.accent }}
          aria-hidden
        />
        <ProjectPreview
          poster={project.poster}
          video={project.video}
          alt={t("previewAlt", { title })}
          host={project.displayHost}
          active={active}
          priority={priority}
        />
      </a>

      <div className="mt-5 flex flex-1 flex-col sm:mt-6">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <StatusBadge status={project.status} />
          <span className="text-xs font-medium text-slate-500">
            {t(`projects.${project.id}.category`)}
          </span>
        </div>

        <h3 className="font-display text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
          {title}
        </h3>
        <p className="mt-2 text-[15px] leading-relaxed text-slate-600">
          {t(`projects.${project.id}.description`)}
        </p>

        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-md text-sm font-semibold text-primary-600 transition-colors hover:text-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
        >
          {t("visit")}
          <span className="sr-only">
            {" "}
            – {title} ({t("newTab")})
          </span>
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden
          />
        </a>
      </div>
    </article>
  );
}

export default function PortfolioGrid() {
  const t = useTranslations("portfolio");
  const locale = useLocale();

  return (
    <section className="section-pad bg-gradient-to-b from-white to-slate-50/80">
      <div className="container-custom">
        <Stagger
          className="grid gap-x-8 gap-y-14 md:grid-cols-2 lg:gap-x-12 lg:gap-y-16"
          stagger={0.08}
        >
          {portfolioProjects.map((project, index) => (
            <StaggerItem key={project.id} className="h-full">
              <ProjectCard project={project} priority={index < 2} />
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal className="mx-auto mt-16 max-w-3xl sm:mt-20">
          <p className="text-center text-sm leading-relaxed text-slate-500">
            {t("note")}
          </p>
        </Reveal>

        <Reveal className="surface-card mx-auto mt-10 flex max-w-3xl flex-col items-center gap-5 p-6 text-center sm:p-10">
          <h2 className="heading-section text-slate-900">{t("cta.title")}</h2>
          <p className="text-lead text-slate-600">{t("cta.description")}</p>
          <Link
            href={`/${locale}/contact`}
            className="btn-premium-primary inline-flex items-center gap-2"
          >
            {t("cta.button")}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
