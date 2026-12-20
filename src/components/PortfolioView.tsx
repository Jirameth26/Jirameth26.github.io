"use client";

import { ReactNode, useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Car,
  Check,
  Copy,
  Cpu,
  Database,
  Download,
  ExternalLink,
  FileText,
  Github,
  Globe,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Music,
  Phone,
  Smartphone,
  Sparkles,
  Workflow,
  X,
} from "lucide-react";
import { ProjectCaseStudy, portfolioData } from "@/data/portfolio";

const interestIcons = {
  music: Music,
  tech: Smartphone,
  ev: Car,
} as const;

const navLinks = [
  { href: "#top", label: "Overview" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
] as const;

interface RevealCardProps {
  children: ReactNode;
  className?: string;
  id?: string;
  delayMs?: number;
  variant?: "glass" | "navy";
}

function RevealCard({
  children,
  className = "",
  id,
  delayMs = 0,
  variant = "glass",
}: RevealCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const surfaceClass = variant === "navy" ? "glass-navy" : "glass-card";

  return (
    <div
      ref={ref}
      id={id}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`apple-reveal ${visible ? "is-visible" : ""} ${className}`}
    >
      <div
        className={`${surfaceClass} flex h-full flex-col justify-between overflow-hidden`}
      >
        {children}
      </div>
    </div>
  );
}

export default function PortfolioView() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [selectedProject, setSelectedProject] =
    useState<ProjectCaseStudy | null>(null);
  const [showCvModal, setShowCvModal] = useState(false);

  // Lock body scroll & handle Escape key when any modal is open
  useEffect(() => {
    const isModalOpen = Boolean(selectedProject || showCvModal);
    if (!isModalOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
        setShowCvModal(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject, showCvModal]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = portfolioData.email;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  return (
    <div className="ambient-mesh min-h-screen text-[#1D1D1F]">
      {/* =========================================
          CLEAN SYMMETRICAL FLOATING GLASS NAVBAR PILL
         ========================================= */}
      <header className="sticky top-4 z-40 flex justify-center px-4">
        <nav
          aria-label="Primary"
          className="apple-glass-nav inline-flex items-center gap-0.5 rounded-full p-1.5 sm:gap-1"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-1.5 text-[12.5px] font-medium text-[#4A5260] transition-colors hover:bg-white/80 hover:text-[#1B365D] sm:px-4 sm:text-[13px]"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      {/* =========================================
          MAIN BENTO GRID
         ========================================= */}
      <main
        id="top"
        className="mx-auto max-w-5xl scroll-mt-24 px-4 py-8 sm:px-6 sm:py-11"
      >
        <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-12">
          {/* ROW 1: HERO GLASS CARD (8 cols) */}
          <RevealCard className="lg:col-span-8" delayMs={0}>
            <div className="flex h-full flex-col justify-between p-7 sm:p-9">
              <div>
                <div
                  className="hero-stagger inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/80 px-3.5 py-1 text-[12px] font-medium text-[#1B365D] shadow-2xs"
                  style={{ animationDelay: "50ms" }}
                >
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  <span>{portfolioData.status}</span>
                </div>

                <h1
                  className="hero-stagger mt-5 bg-gradient-to-br from-[#0F172A] via-[#1B365D] to-[#2B5899] bg-clip-text text-[34px] font-bold leading-[1.08] tracking-[-0.03em] text-transparent sm:text-[44px]"
                  style={{ animationDelay: "120ms" }}
                >
                  {portfolioData.name}
                </h1>

                <p
                  className="hero-stagger mt-2 text-[16px] font-medium text-[#1B365D]/90 sm:text-[17px]"
                  style={{ animationDelay: "180ms" }}
                >
                  {portfolioData.role}
                </p>

                <p
                  className="hero-stagger mt-4 max-w-2xl text-[15px] leading-[1.68] text-[#3F434A]"
                  style={{ animationDelay: "240ms" }}
                >
                  {portfolioData.summary}
                </p>
              </div>

              <div
                className="hero-stagger mt-7 flex flex-wrap items-center gap-2.5"
                style={{ animationDelay: "300ms" }}
              >
                <button
                  type="button"
                  onClick={() => setShowCvModal(true)}
                  className="btn-navy-glass inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-[13.5px] font-medium text-white"
                >
                  <FileText className="h-4 w-4" />
                  <span>View CV</span>
                </button>

                <a
                  href={portfolioData.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/80 px-4 py-2.5 text-[13.5px] font-medium text-[#1D1D1F] shadow-2xs transition-all hover:-translate-y-0.5 hover:bg-white hover:text-[#1B365D]"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#667085]" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/80 bg-white/60 px-4 py-2.5 text-[13.5px] font-medium text-[#1D1D1F] transition-all hover:-translate-y-0.5 hover:bg-white/90"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-600" />
                      <span className="text-emerald-700">Email Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#667085]" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </RevealCard>

          {/* ROW 1: DEEP NAVY LUMINOUS GLASS CARD WITH REAL PORTRAIT (4 cols) */}
          <RevealCard className="lg:col-span-4" delayMs={90} variant="navy">
            <div className="relative flex h-full flex-col justify-between p-7 text-white sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <div className="h-[68px] w-[68px] shrink-0 overflow-hidden rounded-2xl border border-white/30 bg-white/10 shadow-lg ring-2 ring-white/15">
                  <img
                    src={portfolioData.avatarPath}
                    alt={portfolioData.name}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <span className="rounded-full border border-white/20 bg-white/12 px-3 py-1 text-[11.5px] font-medium text-white/95">
                  Year 3 · CS
                </span>
              </div>

              <div className="mt-5 space-y-4">
                <div>
                  <div className="text-[11px] font-medium uppercase tracking-[0.1em] text-sky-200/75">
                    Primary Focus
                  </div>
                  <div className="mt-1 text-[14.5px] font-medium leading-snug text-white">
                    Machine Learning, Model Training &amp; Software Development
                  </div>
                </div>

                <div className="h-px bg-white/15" />

                <div>
                  <div className="text-[11px] font-medium uppercase tracking-[0.1em] text-sky-200/75">
                    Languages
                  </div>
                  <ul className="mt-1.5 space-y-1 text-[12.5px] text-white/90">
                    {portfolioData.languages.map((lang) => (
                      <li
                        key={lang.name}
                        className="flex items-center justify-between gap-2"
                      >
                        <span className="font-medium text-white">
                          {lang.name}
                        </span>
                        <span className="text-sky-100/75">{lang.level}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="h-px bg-white/15" />

                <div className="flex items-center gap-2 text-[12.5px] text-sky-100/85">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-sky-200/80" />
                  <span>{portfolioData.location}</span>
                </div>
              </div>
            </div>
          </RevealCard>

          {/* ROW 1.5: APPLE KEY-SPECS METRIC STRIP (12 cols) */}
          <RevealCard className="lg:col-span-12" delayMs={120}>
            <div className="grid grid-cols-2 divide-y divide-black/[0.06] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
              {portfolioData.keySpecs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex flex-col justify-center px-6 py-5 text-center sm:px-7"
                >
                  <div className="text-[24px] font-bold tracking-[-0.03em] text-[#1B365D] sm:text-[26px]">
                    {spec.value}
                  </div>
                  <div className="mt-0.5 text-[12.5px] font-semibold text-[#1D1D1F]">
                    {spec.label}
                  </div>
                  <div className="mt-0.5 text-[11px] text-[#6E6E73]">
                    {spec.sub}
                  </div>
                </div>
              ))}
            </div>
          </RevealCard>

          {/* ROW 2: FEATURED SENIOR PROJECT — EVSense TH WITH OMODA C5 EV VISUAL (12 cols) */}
          <RevealCard
            id="projects"
            className="scroll-mt-24 lg:col-span-12"
            delayMs={40}
          >
            <div className="grid grid-cols-1 gap-7 p-7 sm:p-9 lg:grid-cols-12 lg:items-center">
              {/* Left Description */}
              <div className="lg:col-span-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1B365D]/15 bg-[#1B365D]/[0.07] px-3 py-1 text-[11.5px] font-semibold text-[#1B365D]">
                    <Sparkles className="h-3 w-3" />
                    {portfolioData.featuredProject.badge}
                  </span>
                  <span className="text-[12px] font-medium text-[#667085]">
                    {portfolioData.featuredProject.period}
                  </span>
                </div>

                <h2 className="mt-4 text-[26px] font-bold tracking-[-0.025em] text-[#1D1D1F] sm:text-[30px]">
                  {portfolioData.featuredProject.name}
                </h2>
                <p className="mt-1 text-[14.5px] font-medium text-[#1B365D]">
                  {portfolioData.featuredProject.subtitle}
                </p>

                <p className="mt-3.5 text-[14.5px] leading-[1.68] text-[#3F434A]">
                  {portfolioData.featuredProject.description}
                </p>

                {/* Compact 3-Step Pipeline */}
                <div className="mt-5 space-y-2">
                  {portfolioData.featuredProject.pipeline.map((stage) => (
                    <div
                      key={stage.step}
                      className="glass-subtile flex items-center gap-3 rounded-xl px-3.5 py-2.5"
                    >
                      <span className="btn-navy-glass flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[10.5px] font-semibold text-white">
                        {stage.step}
                      </span>
                      <div className="min-w-0 text-[12.5px]">
                        <span className="font-semibold text-[#1D1D1F]">
                          {stage.title}:
                        </span>{" "}
                        <span className="text-[#5A6270]">{stage.detail}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {portfolioData.featuredProject.tech.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-white/90 bg-white/80 px-2.5 py-1 text-[11.5px] font-medium text-[#1B365D] shadow-2xs"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setSelectedProject(portfolioData.featuredProject)
                    }
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#1B365D]/18 bg-white/85 px-4 py-1.5 text-[12px] font-semibold text-[#1B365D] shadow-2xs transition-all hover:-translate-y-0.5 hover:bg-white"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>Read Case Study</span>
                  </button>
                </div>
              </div>

              {/* Right Luxury OMODA C5 EV Visual Frame */}
              <div className="lg:col-span-6">
                <div className="group relative overflow-hidden rounded-2xl border border-white/90 bg-white/60 shadow-md">
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={portfolioData.featuredProject.image}
                      alt="OMODA C5 EV 2026 Case Study"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex items-center justify-between border-t border-white/80 bg-white/80 px-4 py-2.5 text-[12px]">
                    <span className="font-semibold text-[#1D1D1F]">
                      OMODA C5 EV 2026
                    </span>
                    <span className="text-[#5A6270]">
                      Real-World Case Study Vehicle
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </RevealCard>

          {/* ROW 3: TWO OPEN-SOURCE PROJECT GLASS CARDS WITH VISUALS (6 + 6 cols) */}
          {portfolioData.projects.map((project, idx) => (
            <RevealCard
              key={project.id}
              className="lg:col-span-6"
              delayMs={idx * 80}
            >
              <div className="flex h-full flex-col justify-between p-6 sm:p-7">
                <div>
                  {/* Project Visual Preview */}
                  <div className="group mb-5 overflow-hidden rounded-2xl border border-white/90 bg-white/60 shadow-sm">
                    <div className="aspect-[16/10] w-full overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.name}
                        className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full border border-[#1B365D]/15 bg-[#1B365D]/[0.07] px-3 py-1 text-[11.5px] font-semibold text-[#1B365D]">
                      {project.badge}
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-white/90 bg-white/80 px-3 py-1 text-[12px] font-medium text-[#1B365D] shadow-2xs transition-all hover:-translate-y-0.5 hover:bg-white"
                      >
                        <BookOpen className="h-3 w-3" />
                        <span>Details</span>
                      </button>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-full border border-white/90 bg-white/80 px-3 py-1 text-[12px] font-medium text-[#1D1D1F] shadow-2xs transition-all hover:-translate-y-0.5 hover:bg-white hover:text-[#1B365D]"
                        >
                          <Globe className="h-3 w-3" />
                          <span>Live</span>
                        </a>
                      )}
                      {project.url && (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-full border border-white/90 bg-white/80 px-3 py-1 text-[12px] font-medium text-[#1D1D1F] shadow-2xs transition-all hover:-translate-y-0.5 hover:bg-white hover:text-[#1B365D]"
                        >
                          <span>GitHub</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>

                  <h3 className="mt-4 text-[22px] font-bold tracking-[-0.02em] text-[#1D1D1F]">
                    {project.name}
                  </h3>

                  <div className="mt-0.5 text-[12.5px] font-medium text-[#5A6270]">
                    {project.highlight}
                  </div>

                  <p className="mt-2.5 text-[14px] leading-[1.65] text-[#3F434A]">
                    {project.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#1B365D]/[0.08] pt-4">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-lg border border-white/90 bg-white/75 px-2.5 py-1 text-[11.5px] font-medium text-[#3F434A]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </RevealCard>
          ))}

          {/* ROW 4: TECHNICAL SKILLS WITH LOGOS (7 cols) + CERTIFICATIONS (5 cols) */}
          <RevealCard
            id="skills"
            className="scroll-mt-24 lg:col-span-7"
            delayMs={0}
          >
            <div className="p-7 sm:p-8">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/90 bg-white/85 text-[#1B365D] shadow-2xs">
                  <Cpu className="h-4 w-4" />
                </span>
                <h2 className="text-[19px] font-bold tracking-[-0.02em] text-[#1D1D1F]">
                  Technical Skills
                </h2>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {portfolioData.skillGroups.map((group) => (
                  <div key={group.title}>
                    <h3 className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#5A6270]">
                      {group.title}
                    </h3>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {group.items.map((skill) => (
                        <span
                          key={skill.name}
                          className="glass-subtile inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[12.5px] font-medium text-[#1D1D1F]"
                        >
                          {skill.iconUrl ? (
                            <img
                              src={skill.iconUrl}
                              alt=""
                              aria-hidden="true"
                              className="h-4 w-4 shrink-0 object-contain"
                            />
                          ) : "fallbackIcon" in skill &&
                            skill.fallbackIcon === "database" ? (
                            <Database className="h-3.5 w-3.5 shrink-0 text-[#1B365D]" />
                          ) : (
                            <Workflow className="h-3.5 w-3.5 shrink-0 text-[#1B365D]" />
                          )}
                          <span>{skill.name}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </RevealCard>

          <RevealCard className="lg:col-span-5" delayMs={80}>
            <div className="p-7 sm:p-8">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/90 bg-white/85 text-[#1B365D] shadow-2xs">
                  <Award className="h-4 w-4" />
                </span>
                <h2 className="text-[19px] font-bold tracking-[-0.02em] text-[#1D1D1F]">
                  Certifications &amp; Activities
                </h2>
              </div>

              <ul className="mt-5 space-y-3">
                {portfolioData.certifications.map((cert) => (
                  <li
                    key={cert.title}
                    className="glass-subtile rounded-2xl p-3.5"
                  >
                    <div className="text-[13.5px] font-semibold text-[#1D1D1F]">
                      {cert.title}
                    </div>
                    <div className="mt-0.5 text-[12px] text-[#5A6270]">
                      {cert.meta}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </RevealCard>

          {/* ROW 5: EDUCATION WITH RMUTT & SKR LOGOS (7 cols) + INTERESTS WITH MAN CITY CREST & CONTACT (5 cols) */}
          <RevealCard
            id="education"
            className="scroll-mt-24 lg:col-span-7"
            delayMs={0}
          >
            <div className="p-7 sm:p-8">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/90 bg-white/85 text-[#1B365D] shadow-2xs">
                  <GraduationCap className="h-4 w-4" />
                </span>
                <h2 className="text-[19px] font-bold tracking-[-0.02em] text-[#1D1D1F]">
                  Education
                </h2>
              </div>

              <div className="mt-5 space-y-5">
                {portfolioData.education.map((edu, index) => (
                  <div
                    key={edu.institution}
                    className={`flex items-start gap-4 ${
                      index > 0 ? "border-t border-[#1B365D]/[0.08] pt-5" : ""
                    }`}
                  >
                    {/* Institution Crest Logo */}
                    <div className="flex h-13 w-13 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/95 bg-white p-1.5 shadow-xs">
                      <img
                        src={edu.logo}
                        alt={edu.institution}
                        className="h-full w-full object-contain"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-[15px] font-semibold text-[#1D1D1F]">
                          {edu.institution}
                        </h3>
                        <span className="rounded-full border border-white/90 bg-white/75 px-2.5 py-0.5 text-[11.5px] font-medium text-[#5A6270]">
                          {edu.period}
                        </span>
                      </div>
                      <div className="mt-0.5 text-[13px] font-medium text-[#1B365D]">
                        {edu.degree}
                      </div>
                      <p className="mt-1.5 text-[13px] leading-[1.62] text-[#3F434A]">
                        {edu.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </RevealCard>

          <RevealCard
            id="contact"
            className="scroll-mt-24 lg:col-span-5"
            delayMs={80}
          >
            <div className="flex h-full flex-col justify-between p-7 sm:p-8">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/90 bg-white/85 text-[#1B365D] shadow-2xs">
                    <Layers className="h-4 w-4" />
                  </span>
                  <h2 className="text-[19px] font-bold tracking-[-0.02em] text-[#1D1D1F]">
                    Beyond Code &amp; Contact
                  </h2>
                </div>

                {/* Interests Mini Glass Grid (with Manchester City Crest) */}
                <div className="mt-4 grid grid-cols-2 gap-2">
                  {portfolioData.interests.map((item) => {
                    if (item.type === "logo") {
                      return (
                        <div
                          key={item.label}
                          className="glass-subtile flex items-center gap-2 rounded-xl px-3 py-2.5 text-[12px] font-medium text-[#1D1D1F]"
                        >
                          <img
                            src={item.logoUrl}
                            alt="Manchester City FC"
                            className="h-5 w-5 shrink-0 object-contain"
                          />
                          <span className="leading-tight">{item.label}</span>
                        </div>
                      );
                    }
                    const Icon = interestIcons[item.icon];
                    return (
                      <div
                        key={item.label}
                        className="glass-subtile flex items-center gap-2 rounded-xl px-3 py-2.5 text-[12px] font-medium text-[#1D1D1F]"
                      >
                        <Icon className="h-4 w-4 shrink-0 text-[#1B365D]" />
                        <span className="leading-tight">{item.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Direct Contact Rows */}
              <div className="mt-6 space-y-1.5 border-t border-[#1B365D]/[0.08] pt-5 text-[13px]">
                <a
                  href={`mailto:${portfolioData.email}`}
                  className="flex items-center justify-between rounded-xl px-3 py-2 text-[#1D1D1F] transition-colors hover:bg-white/75"
                >
                  <span className="flex items-center gap-2.5 truncate">
                    <Mail className="h-4 w-4 shrink-0 text-[#1B365D]" />
                    <span className="truncate">{portfolioData.email}</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#667085]" />
                </a>

                <a
                  href={`tel:${portfolioData.phone}`}
                  className="flex items-center justify-between rounded-xl px-3 py-2 text-[#1D1D1F] transition-colors hover:bg-white/75"
                >
                  <span className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 shrink-0 text-[#1B365D]" />
                    <span>{portfolioData.phone}</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#667085]" />
                </a>

                <a
                  href={portfolioData.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl px-3 py-2 text-[#1D1D1F] transition-colors hover:bg-white/75"
                >
                  <span className="flex items-center gap-2.5">
                    <Github className="h-4 w-4 shrink-0 text-[#1B365D]" />
                    <span>github.com/{portfolioData.githubHandle}</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#667085]" />
                </a>
              </div>
            </div>
          </RevealCard>
        </div>
      </main>

      {/* Clean Translucent Footer */}
      <footer className="border-t border-white/75 bg-white/40 py-7 text-center text-[12.5px] text-[#5A6270]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          © {new Date().getFullYear()} {portfolioData.name} · Built with Next.js
          &amp; Tailwind CSS
        </div>
      </footer>

      {/* =========================================
          MODAL 1: PROJECT CASE STUDY GLASS SHEET
         ========================================= */}
      {selectedProject && (
        <div
          className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/35 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="modal-sheet max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-[28px] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-[#1B365D]/15 bg-[#1B365D]/[0.08] px-3 py-0.5 text-[11.5px] font-semibold text-[#1B365D]">
                    {selectedProject.badge}
                  </span>
                  <span className="text-[12px] font-medium text-[#667085]">
                    {selectedProject.period}
                  </span>
                </div>
                <h2
                  id="case-study-title"
                  className="mt-3 text-[24px] font-bold tracking-[-0.02em] text-[#1D1D1F] sm:text-[28px]"
                >
                  {selectedProject.name}
                </h2>
                <p className="mt-0.5 text-[13.5px] font-medium text-[#1B365D]">
                  {selectedProject.highlight}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-black/[0.08] bg-white/80 text-[#4A5260] transition-colors hover:bg-white hover:text-[#1D1D1F]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Project Hero Image inside Modal */}
            <div className="mt-5 overflow-hidden rounded-2xl border border-white/90 shadow-sm">
              <div className="aspect-[16/9] w-full overflow-hidden bg-white">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.name}
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>

            <div className="mt-5 space-y-4 text-[14px] leading-[1.68] text-[#3F434A]">
              <div className="glass-subtile rounded-2xl p-4">
                <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#1B365D]">
                  Problem
                </div>
                <p className="mt-1.5">{selectedProject.caseStudy.problem}</p>
              </div>

              <div className="glass-subtile rounded-2xl p-4">
                <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#1B365D]">
                  Approach &amp; Architecture
                </div>
                <p className="mt-1.5">{selectedProject.caseStudy.approach}</p>
              </div>

              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#5A6270]">
                  Key Engineering Highlights
                </div>
                <ul className="mt-2 space-y-1.5 pl-4 list-disc marker:text-[#1B365D]">
                  {selectedProject.caseStudy.highlights.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[#1B365D]/15 bg-[#EFF4FA]/80 p-4">
                <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#1B365D]">
                  Key Takeaway
                </div>
                <p className="mt-1 text-[13.5px] text-[#1D1D1F]">
                  {selectedProject.caseStudy.takeaway}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-black/[0.08] pt-5">
              <div className="flex flex-wrap gap-1.5">
                {selectedProject.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-lg border border-black/[0.06] bg-white px-2.5 py-1 text-[11.5px] font-medium text-[#1B365D]"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.08] bg-white px-4 py-2 text-[12.5px] font-medium text-[#1D1D1F] transition-colors hover:text-[#1B365D]"
                  >
                    <Globe className="h-3.5 w-3.5" />
                    <span>Live Demo</span>
                  </a>
                )}
                {selectedProject.url && (
                  <a
                    href={selectedProject.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-navy-glass inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[12.5px] font-medium text-white"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>View Repository</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================
          MODAL 2: IN-PAGE CV PREVIEW GLASS SHEET
         ========================================= */}
      {showCvModal && (
        <div
          className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/40 p-3 backdrop-blur-xs sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-preview-title"
          onClick={() => setShowCvModal(false)}
        >
          <div
            className="modal-sheet flex h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-[26px]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/[0.08] px-5 py-3.5">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#EFF4FA] text-[#1B365D]">
                  <FileText className="h-4 w-4" />
                </span>
                <div>
                  <h2
                    id="cv-preview-title"
                    className="text-[14.5px] font-semibold text-[#1D1D1F]"
                  >
                    {portfolioData.name} — CV
                  </h2>
                  <p className="text-[11.5px] text-[#667085]">
                    A4 PDF Preview
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={portfolioData.cvPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.08] bg-white px-3.5 py-1.5 text-[12px] font-medium text-[#1D1D1F] transition-colors hover:text-[#1B365D]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Open Tab</span>
                </a>
                <a
                  href={portfolioData.cvPath}
                  download="Jirameth_Juikumjorn_CV.pdf"
                  className="btn-navy-glass inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12px] font-medium text-white"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download PDF</span>
                </a>
                <button
                  type="button"
                  onClick={() => setShowCvModal(false)}
                  aria-label="Close CV preview"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-black/[0.08] bg-white text-[#4A5260] transition-colors hover:text-[#1D1D1F]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 bg-[#E5E9F0]">
              <iframe
                src={`${portfolioData.cvPath}#view=FitH`}
                title="Jirameth Juikumjorn CV PDF"
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
