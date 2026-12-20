"use client";

import { useCallback, useEffect, useState } from "react";
import {
  ArrowUpRight,
  FileText,
  X,
} from "lucide-react";
import SkillOrbitGlobe from "@/components/SkillOrbitGlobe";
import {
  CERTIFICATIONS,
  EDUCATION,
  NAV_SECTIONS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  type CertificationItem,
} from "@/data/portfolio";

export default function PortfolioApp() {
  const [activeSection, setActiveSection] = useState<string>("about");
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(
    null
  );
  const [closingCert, setClosingCert] = useState(false);

  const openCertModal = (cert: CertificationItem) => {
    setClosingCert(false);
    setSelectedCert(cert);
  };

  const closeCertModal = useCallback(() => {
    if (!selectedCert || closingCert) return;
    setClosingCert(true);
    setTimeout(() => {
      setSelectedCert(null);
      setClosingCert(false);
    }, 190);
  }, [selectedCert, closingCert]);

  // Scroll-spy for left navigation
  useEffect(() => {
    const sections = NAV_SECTIONS.map((s) =>
      document.getElementById(s.id)
    ).filter(Boolean) as HTMLElement[];

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top
          );
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-18% 0px -65% 0px",
        threshold: 0,
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  // Modal Escape key & scroll lock
  useEffect(() => {
    if (!selectedCert) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeCertModal();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedCert, closeCertModal]);

  return (
    <div className="relative z-10 min-h-screen text-[#94A3B8]">
      {/* Skip to content */}
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#7DD3FC] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#0F1D33] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
      >
        Skip to content
      </a>

      <div className="relative z-10 mx-auto min-h-screen max-w-screen-xl px-6 py-12 md:px-12 md:py-20 lg:px-20 lg:py-0">
        <div className="lg:flex lg:justify-between lg:gap-12">
          {/* LEFT STICKY COLUMN */}
          <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[44%] lg:flex-col lg:justify-between lg:py-24">
            <div>
              <h1 className="font-display text-[40px] font-semibold leading-[1.08] tracking-[-0.02em] text-[#E2E8F0] sm:text-[48px]">
                <a
                  href="#about"
                  className="transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC] rounded-sm"
                >
                  {PROFILE.name}
                </a>
              </h1>

              <h2 className="font-display mt-3 text-[20px] font-semibold leading-[1.2] tracking-[-0.01em] text-[#E2E8F0]/90">
                {PROFILE.role}
              </h2>

              <p className="mt-4 max-w-sm text-[16px] font-normal leading-[1.55] tracking-[-0.012em] text-[#94A3B8]">
                {PROFILE.tagline}
              </p>

              {/* View Full Résumé link — Brittany Chiang style under tagline */}
              <div className="mt-5">
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-baseline text-[15px] font-semibold leading-tight text-[#E2E8F0] transition-colors duration-150 hover:text-[#7DD3FC] focus-visible:text-[#7DD3FC] focus-visible:outline-none"
                >
                  <span>View Resume</span>
                  <ArrowUpRight
                    className="ml-1 inline-block h-4 w-4 shrink-0 translate-y-0.5 transition-transform duration-150 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    strokeWidth={1.7}
                  />
                </a>
              </div>

              {/* Vertical Scroll-Spy Navigation (Desktop — Brittany Chiang proportions) */}
              <nav aria-label="In-page jump links" className="hidden lg:block">
                <ul className="mt-14 w-max space-y-1">
                  {NAV_SECTIONS.map((item) => {
                    const isActive = activeSection === item.id;
                    return (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          className="group flex items-center py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC] rounded-sm"
                        >
                          <span
                            aria-hidden="true"
                            className={`mr-4 h-px w-16 origin-left transition-[transform,background-color] duration-200 ease-out ${
                              isActive
                                ? "scale-x-100 bg-[#E2E8F0]"
                                : "scale-x-50 bg-[#64748B] group-hover:scale-x-100 group-hover:bg-[#E2E8F0]"
                            }`}
                          />
                          <span
                            className={`text-[13px] font-semibold uppercase tracking-[0.12em] transition-colors duration-150 ${
                              isActive
                                ? "text-[#E2E8F0]"
                                : "text-[#64748B] group-hover:text-[#E2E8F0]"
                            }`}
                          >
                            {item.label}
                          </span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </div>

            {/* Bottom Contact Icons — Optically balanced monochrome icon row */}
            <ul
              aria-label="Social and contact links"
              className="mt-8 flex items-center gap-5 lg:mt-0"
            >
              <li className="flex h-6 w-6 items-center justify-center">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub (opens in a new tab)"
                  title="GitHub"
                  className="flex h-6 w-6 items-center justify-center text-[#94A3B8] transition-colors duration-150 hover:text-[#E2E8F0] focus-visible:text-[#E2E8F0] focus-visible:outline-none"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 16 16"
                    fill="currentColor"
                    className="h-[22px] w-[22px]"
                    aria-hidden="true"
                  >
                    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
                  </svg>
                </a>
              </li>

              <li className="flex h-6 w-6 items-center justify-center">
                <a
                  href={PROFILE.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram (opens in a new tab)"
                  title="Instagram"
                  className="flex h-6 w-6 items-center justify-center text-[#94A3B8] transition-colors duration-150 hover:text-[#E2E8F0] focus-visible:text-[#E2E8F0] focus-visible:outline-none"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 1000 1000"
                    fill="currentColor"
                    className="h-[21px] w-[21px]"
                    aria-hidden="true"
                  >
                    <path d="M295.42,6c-53.2,2.51-89.53,11-121.29,23.48-32.87,12.81-60.73,30-88.45,57.82S40.89,143,28.17,175.92c-12.31,31.83-20.65,68.19-23,121.42S2.3,367.68,2.56,503.46,3.42,656.26,6,709.6c2.54,53.19,11,89.51,23.48,121.28,12.83,32.87,30,60.72,57.83,88.45S143,964.09,176,976.83c31.8,12.29,68.17,20.67,121.39,23s70.35,2.87,206.09,2.61,152.83-.86,206.16-3.39S799.1,988,830.88,975.58c32.87-12.86,60.74-30,88.45-57.84S964.1,862,976.81,829.06c12.32-31.8,20.69-68.17,23-121.35,2.33-53.37,2.88-70.41,2.62-206.17s-.87-152.78-3.4-206.1-11-89.53-23.47-121.32c-12.85-32.87-30-60.7-57.82-88.45S862,40.87,829.07,28.19c-31.82-12.31-68.17-20.7-121.39-23S637.33,2.3,501.54,2.56,348.75,3.4,295.42,6m5.84,903.88c-48.75-2.12-75.22-10.22-92.86-17-23.36-9-40-19.88-57.58-37.29s-28.38-34.11-37.5-57.42c-6.85-17.64-15.1-44.08-17.38-92.83-2.48-52.69-3-68.51-3.29-202s.22-149.29,2.53-202c2.08-48.71,10.23-75.21,17-92.84,9-23.39,19.84-40,37.29-57.57s34.1-28.39,57.43-37.51c17.62-6.88,44.06-15.06,92.79-17.38,52.73-2.5,68.53-3,202-3.29s149.31.21,202.06,2.53c48.71,2.12,75.22,10.19,92.83,17,23.37,9,40,19.81,57.57,37.29s28.4,34.07,37.52,57.45c6.89,17.57,15.07,44,17.37,92.76,2.51,52.73,3.08,68.54,3.32,202s-.23,149.31-2.54,202c-2.13,48.75-10.21,75.23-17,92.89-9,23.35-19.85,40-37.31,57.56s-34.09,28.38-57.43,37.5c-17.6,6.87-44.07,15.07-92.76,17.39-52.73,2.48-68.53,3-202.05,3.29s-149.27-.25-202-2.53m407.6-674.61a60,60,0,1,0,59.88-60.1,60,60,0,0,0-59.88,60.1M245.77,503c.28,141.8,115.44,256.49,257.21,256.22S759.52,643.8,759.25,502,643.79,245.48,502,245.76,245.5,361.22,245.77,503m90.06-.18a166.67,166.67,0,1,1,167,166.34,166.65,166.65,0,0,1-167-166.34" />
                  </svg>
                </a>
              </li>

              <li className="flex h-6 w-6 items-center justify-center">
                <a
                  href={PROFILE.gmailComposeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Compose email to ${PROFILE.email} in Gmail (opens in a new tab)`}
                  title={`Email ${PROFILE.email}`}
                  className="flex h-6 w-6 items-center justify-center text-[#94A3B8] transition-colors duration-150 hover:text-[#E2E8F0] focus-visible:text-[#E2E8F0] focus-visible:outline-none"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="1.5 3.75 21 16.5"
                    fill="currentColor"
                    className="h-[19px] w-[24px]"
                    aria-hidden="true"
                  >
                    <path d="M1.5 8.67v8.58a3 3 0 003 3h15a3 3 0 003-3V8.67l-8.928 5.493a3 3 0 01-3.144 0L1.5 8.67z" />
                    <path d="M22.5 6.908V6.75a3 3 0 00-3-3h-15a3 3 0 00-3 3v.158l9.714 5.978a1.5 1.5 0 001.572 0L22.5 6.908z" />
                  </svg>
                </a>
              </li>

              <li className="flex h-6 w-6 items-center justify-center">
                <a
                  href={PROFILE.phoneHref}
                  aria-label={`Phone ${PROFILE.phone}`}
                  title={PROFILE.phone}
                  className="flex h-6 w-6 items-center justify-center text-[#94A3B8] transition-colors duration-150 hover:text-[#E2E8F0] focus-visible:text-[#E2E8F0] focus-visible:outline-none"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="1.5 1.5 21 21"
                    fill="currentColor"
                    className="h-[20px] w-[20px]"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M1.5 4.5a3 3 0 013-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 01-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 006.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 011.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 01-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5z"
                      clipRule="evenodd"
                    />
                  </svg>
                </a>
              </li>
            </ul>
          </header>

          {/* RIGHT SCROLLABLE COLUMN */}
          <main id="content" className="pt-16 lg:w-[54%] lg:py-24">
            {/* 01. ABOUT */}
            <section
              id="about"
              aria-label="About"
              className="mb-20 scroll-mt-16 md:mb-24 lg:mb-28 lg:scroll-mt-24"
            >
              <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-[#0F1D33]/80 px-6 py-3 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
                <h2 className="text-[13px] font-semibold text-[#E2E8F0]">
                  About
                </h2>
              </div>

              <div className="space-y-4 text-[16px] font-normal leading-[1.65] tracking-[-0.012em] text-[#94A3B8]">
                <p>
                  Third-year Computer Science student at{" "}
                  <span className="font-semibold text-[#E2E8F0]">RMUTT</span>{" "}
                  focused on{" "}
                  <span className="font-semibold text-[#E2E8F0]">
                    applied machine learning
                  </span>{" "}
                  and{" "}
                  <span className="font-semibold text-[#E2E8F0]">
                    software engineering
                  </span>
                  —from structured UML &amp; ER system design to working data
                  pipelines and deployed web applications.
                </p>

                <p>
                  Currently developing{" "}
                  <span className="font-semibold text-[#E2E8F0]">
                    EVSense TH
                  </span>
                  , an offline-first{" "}
                  <span className="font-semibold text-[#E2E8F0]">
                    Flutter + FastAPI + SQLite
                  </span>{" "}
                  pipeline predicting EV energy usage on an{" "}
                  <span className="font-semibold text-[#E2E8F0]">
                    OMODA C5 EV 2026
                  </span>{" "}
                  with XGBoost and LightGBM. Open to{" "}
                  <span className="font-semibold text-[#7DD3FC]">
                    ML and software development internships
                  </span>
                  .
                </p>
              </div>
            </section>

            {/* 02. PROJECTS */}
            <section
              id="projects"
              aria-label="Projects"
              className="mb-20 scroll-mt-16 md:mb-24 lg:mb-28 lg:scroll-mt-24"
            >
              <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-[#0F1D33]/80 px-6 py-3 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
                <h2 className="text-[13px] font-semibold text-[#E2E8F0]">
                  Projects
                </h2>
              </div>

              <ul className="group/list">
                {PROJECTS.map((project) => (
                  <li key={project.id} className="mb-12 last:mb-0">
                    <div className="group relative grid gap-4 pb-1 transition-opacity duration-200 transform-gpu sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
                      {/* Brittany Chiang exact hover surface */}
                      <div
                        aria-hidden="true"
                        className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-[#1B365D]/40 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg"
                      />

                      {/* Left Thumbnail */}
                      <div className="z-10 sm:col-span-3 sm:pt-1">
                        <div className="overflow-hidden rounded border-2 border-slate-200/10 bg-[#162947] transition group-hover:border-slate-200/30">
                          <img
                            src={project.image}
                            alt={project.imageAlt}
                            loading="lazy"
                            decoding="async"
                            className="aspect-[16/10] w-full object-cover"
                          />
                        </div>
                        <p className="font-tabular mt-2.5 text-[12px] font-normal text-[#64748B]">
                          {project.period}
                        </p>
                      </div>

                      {/* Right Content */}
                      <div className="z-10 sm:col-span-5">
                        <h3 className="text-[16px] font-semibold leading-snug text-[#E2E8F0]">
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group/link inline-flex items-baseline text-left text-[#E2E8F0] transition-colors duration-150 hover:text-[#7DD3FC] focus-visible:text-[#7DD3FC] group-hover:text-[#7DD3FC] focus-visible:outline-none"
                          >
                            <span className="absolute -inset-x-4 -inset-y-2.5 hidden rounded md:-inset-x-6 md:-inset-y-4 lg:block" />
                            <span>
                              {project.title}
                              <span className="font-normal text-[#94A3B8] transition-colors duration-150 group-hover:text-[#7DD3FC]/80">
                                {" "}
                                · {project.role}
                              </span>
                            </span>
                            <ArrowUpRight
                              className="ml-1 inline-block h-4 w-4 shrink-0 translate-y-px transition-transform duration-150 group-hover:-translate-y-1 group-hover:translate-x-1"
                              strokeWidth={1.6}
                            />
                          </a>
                        </h3>

                        <p className="mt-2 text-[14px] font-normal leading-relaxed text-[#94A3B8]">
                          {project.summary}
                        </p>

                        <ul
                          aria-label="Technologies used"
                          className="mt-4 flex flex-wrap gap-1.5"
                        >
                            {project.tech.map((item) => (
                              <li key={item}>
                                <span className="inline-flex items-center rounded-full bg-[#38BDF8]/10 px-3 py-1 text-[12px] font-medium leading-4 text-[#7DD3FC]">
                                  {item}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </li>
                ))}
              </ul>
            </section>

            {/* 03. EDUCATION */}
            <section
              id="education"
              aria-label="Education"
              className="mb-20 scroll-mt-16 md:mb-24 lg:mb-28 lg:scroll-mt-24"
            >
              <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-[#0F1D33]/80 px-6 py-3 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
                <h2 className="text-[13px] font-semibold text-[#E2E8F0]">
                  Education
                </h2>
              </div>

              <ol className="group/list">
                {EDUCATION.map((edu) => (
                  <li key={edu.school} className="mb-12 last:mb-0">
                    <div className="group relative grid pb-1 transition-opacity duration-200 transform-gpu sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
                      <div
                        aria-hidden="true"
                        className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-[#1B365D]/40 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg"
                      />

                      <div className="z-10 mb-2 mt-1 sm:col-span-2">
                        <span className="font-tabular text-[12px] font-medium uppercase tracking-wide text-[#64748B]">
                          {edu.period}
                        </span>
                      </div>

                      <div className="z-10 sm:col-span-6">
                        <h3 className="text-[16px] font-semibold leading-snug text-[#E2E8F0]">
                          <a
                            href={edu.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group/link inline-flex items-baseline text-[#E2E8F0] transition-colors duration-150 hover:text-[#7DD3FC] focus-visible:text-[#7DD3FC] group-hover:text-[#7DD3FC] focus-visible:outline-none"
                          >
                            <span className="absolute -inset-x-4 -inset-y-2.5 hidden rounded md:-inset-x-6 md:-inset-y-4 lg:block" />
                            <span>{edu.school}</span>
                            <ArrowUpRight
                              className="ml-1 inline-block h-4 w-4 shrink-0 translate-y-px transition-transform duration-150 group-hover:-translate-y-1 group-hover:translate-x-1"
                              strokeWidth={1.6}
                            />
                          </a>
                        </h3>
                        <p className="mt-1 text-[14px] font-medium text-[#7DD3FC]/90">
                          {edu.degree}
                        </p>
                        <p className="mt-0.5 text-[12px] text-[#64748B]">
                          {edu.location}
                        </p>

                        {edu.details && (
                          <p className="mt-2.5 text-[14px] leading-relaxed text-[#94A3B8]">
                            {edu.details}
                          </p>
                        )}

                        {edu.coursework && (
                          <ul
                            aria-label="Relevant coursework"
                            className="mt-3.5 flex flex-wrap gap-1.5"
                          >
                            {edu.coursework.map((course) => (
                              <li key={course}>
                                <span className="inline-flex items-center rounded-full bg-[#38BDF8]/10 px-3 py-1 text-[12px] font-medium leading-4 text-[#7DD3FC]">
                                  {course}
                                </span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            {/* 04. CERTIFICATIONS */}
            <section
              id="certifications"
              aria-label="Certifications"
              className="mb-20 scroll-mt-16 md:mb-24 lg:mb-28 lg:scroll-mt-24"
            >
              <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-[#0F1D33]/80 px-6 py-3 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
                <h2 className="text-[13px] font-semibold text-[#E2E8F0]">
                  Certifications
                </h2>
              </div>

              <ul className="group/list">
                {CERTIFICATIONS.map((cert) => (
                  <li key={cert.id} className="mb-12 last:mb-0">
                    <div className="group relative grid gap-4 pb-1 transition-opacity duration-200 transform-gpu sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
                      <div
                        aria-hidden="true"
                        className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-[#1B365D]/40 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg"
                      />

                      {/* Exact same thumbnail size & format as Projects */}
                      <div className="z-10 sm:col-span-3 sm:pt-1">
                        {cert.thumbnail && (
                          <button
                            type="button"
                            onClick={() => openCertModal(cert)}
                            className="block w-full overflow-hidden rounded border-2 border-slate-200/10 bg-[#162947] transition group-hover:border-slate-200/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC]"
                            aria-label={`Preview ${cert.title}`}
                          >
                            <img
                              src={cert.thumbnail}
                              alt={cert.title}
                              loading="lazy"
                              decoding="async"
                              className="aspect-[16/10] w-full scale-[1.015] object-cover"
                            />
                          </button>
                        )}
                        <p className="font-tabular mt-2.5 text-[12px] font-normal text-[#64748B]">
                          {cert.date}
                        </p>
                      </div>

                      <div className="z-10 sm:col-span-5">
                        <h3 className="text-[16px] font-semibold leading-snug text-[#E2E8F0]">
                          <button
                            type="button"
                            onClick={() => openCertModal(cert)}
                            className="group/link inline-flex items-baseline text-left text-[#E2E8F0] transition-colors duration-150 hover:text-[#7DD3FC] focus-visible:text-[#7DD3FC] group-hover:text-[#7DD3FC] focus-visible:outline-none"
                          >
                            <span className="absolute -inset-x-4 -inset-y-2.5 hidden rounded md:-inset-x-6 md:-inset-y-4 lg:block" />
                            <span>
                              {cert.title}
                              <span className="font-normal text-[#94A3B8] transition-colors duration-150 group-hover:text-[#7DD3FC]/80">
                                {" "}
                                · {cert.issuer}
                              </span>
                            </span>
                            <ArrowUpRight
                              className="ml-1 inline-block h-4 w-4 shrink-0 translate-y-px transition-transform duration-150 group-hover:-translate-y-1 group-hover:translate-x-1"
                              strokeWidth={1.6}
                            />
                          </button>
                        </h3>
                        {cert.note && (
                          <p className="mt-2 text-[14px] leading-relaxed text-[#94A3B8]">
                            {cert.note}
                          </p>
                        )}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            {/* 05. SKILLS + 3D SKILL ORBIT GLOBE */}
            <section
              id="skills"
              aria-label="Skills"
              className="mb-16 scroll-mt-16 md:mb-20 lg:mb-24 lg:scroll-mt-24"
            >
              <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-[#0F1D33]/80 px-6 py-3 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
                <h2 className="text-[13px] font-semibold text-[#E2E8F0]">
                  Skills
                </h2>
              </div>

              <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
                {SKILL_GROUPS.map((group) => (
                  <div
                    key={group.category}
                    className="grid gap-3 py-4 sm:grid-cols-8 sm:items-baseline sm:gap-6"
                  >
                    <h3 className="text-[13px] font-semibold text-[#7DD3FC] sm:col-span-2">
                      {group.category}
                    </h3>
                    <p className="text-[14px] leading-relaxed text-[#E2E8F0]/90 sm:col-span-6">
                      {group.items.join(", ")}
                    </p>
                  </div>
                ))}
              </div>

              <SkillOrbitGlobe />
            </section>
          </main>
        </div>
      </div>

      {/* CERTIFICATE MODAL */}
      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          onClick={closeCertModal}
          className={`fixed inset-0 z-50 flex items-center justify-center bg-[#060D1A]/75 p-4 backdrop-blur-sm ${
            closingCert ? "modal-backdrop-exit" : "modal-backdrop-enter"
          }`}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/[0.10] bg-[#13243E] p-6 shadow-2xl sm:p-8 ${
              closingCert ? "modal-panel-exit" : "modal-panel-enter"
            }`}
          >
            <button
              type="button"
              onClick={closeCertModal}
              aria-label="Close dialog"
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-md text-[#94A3B8] transition-colors duration-150 hover:bg-white/[0.06] hover:text-[#E2E8F0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC]"
            >
              <X className="h-4 w-4" strokeWidth={1.6} />
            </button>

            <p className="font-tabular text-[12px] font-medium text-[#7DD3FC]">
              {selectedCert.issuer} · {selectedCert.date}
            </p>
            <h3
              id="cert-modal-title"
              className="font-display mt-1.5 pr-10 text-[22px] font-semibold tracking-[-0.015em] text-[#E2E8F0]"
            >
              {selectedCert.title}
            </h3>

            {selectedCert.thumbnail && (
              <div className="mt-5 overflow-hidden rounded-lg border border-white/[0.08] bg-[#0F1D33]">
                <img
                  src={selectedCert.thumbnail}
                  alt={selectedCert.title}
                  className="w-full scale-[1.01] object-cover"
                />
              </div>
            )}

            {selectedCert.note && (
              <p className="mt-4 text-[14px] leading-relaxed text-[#94A3B8]">
                {selectedCert.note}
              </p>
            )}

            <div className="mt-6 flex flex-wrap gap-3 border-t border-white/[0.08] pt-5">
              {selectedCert.pdfUrl && (
                <a
                  href={selectedCert.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 rounded-md bg-[#7DD3FC] px-4 text-[13px] font-semibold text-[#0F1D33] transition-colors duration-150 hover:bg-[#BAE6FD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC]"
                >
                  <FileText className="h-4 w-4" strokeWidth={1.6} />
                  <span>Open original PDF</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
                </a>
              )}
              {selectedCert.verifyUrl && (
                <a
                  href={selectedCert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 rounded-md border border-white/[0.14] px-4 text-[13px] font-medium text-[#E2E8F0] transition-colors duration-150 hover:border-[#7DD3FC]/40 hover:text-[#7DD3FC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC]"
                >
                  <span>Verify credential</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
