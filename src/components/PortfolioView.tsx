"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Award,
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
  Languages,
  Mail,
  MapPin,
  Menu,
  Music,
  Phone,
  Smartphone,
  Sparkles,
  Workflow,
  X,
} from "lucide-react";
import {
  CertificationItem,
  ProjectCaseStudy,
  portfolioData,
} from "@/data/portfolio";
import LaocoonBackground from "@/components/LaocoonBackground";
import SkillOrbitGlobe from "@/components/SkillOrbitGlobe";

const interestIcons = {
  music: Music,
  tech: Smartphone,
  ev: Car,
} as const;

const navLinks = [
  { href: "#top", label: "HOME" },
  { href: "#about", label: "ABOUT" },
  { href: "#projects", label: "PROJECTS" },
  { href: "#skills", label: "SKILLS" },
  { href: "#education", label: "EDUCATION" },
  { href: "#certifications", label: "CERTIFICATES" },
  { href: "#contact", label: "CONTACT" },
] as const;

function RollingText({ text }: { text: string }) {
  return (
    <span className="inline-flex">
      {text.split("").map((char, idx) => (
        <span key={idx} className="roll-char">
          <span
            className="roll-char-inner"
            style={{ transitionDelay: `${idx * 14}ms` }}
          >
            {char === " " ? "\u00A0" : char}
          </span>
          <span
            aria-hidden="true"
            className="roll-char-clone"
            style={{ transitionDelay: `${idx * 14}ms` }}
          >
            {char === " " ? "\u00A0" : char}
          </span>
        </span>
      ))}
    </span>
  );
}

const heroRoles = [
  "Computer Science Student @ RMUTT",
  "Machine Learning & Model Training",
  "Software & Full-Stack Engineering",
  "Real-World Data & EV Analytics",
];

const heroMarqueeItems = [
  "Machine Learning",
  "Model Training",
  "Computer Science",
  "Software Engineering",
  "Real-World Data",
  "System Design",
];

const marqueeBandBItems = [
  "EVSense TH",
  "SmartRecyclingBin",
  "FoundIT",
  "Offline-First Architecture",
  "MobileNetV2",
  "UML & ER Modeling",
  "REST APIs",
  "Model Evaluation",
];

function getDisplayHost(url?: string) {
  if (!url) return "github.com/Jirameth26";
  try {
    return new URL(url).hostname;
  } catch {
    return url.replace(/^https?:\/\//, "");
  }
}

export default function PortfolioView() {
  const progressBarRef = useRef<HTMLDivElement>(null);
  const portraitCardRef = useRef<HTMLDivElement>(null);
  const portraitGlareRef = useRef<HTMLDivElement>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [navVisible, setNavVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loaderExiting, setLoaderExiting] = useState(false);
  const [loaderDone, setLoaderDone] = useState(false);
  const lastScrollY = useRef(0);
  const isScrolledRef = useRef(false);
  const navVisibleRef = useRef(true);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [typedRole, setTypedRole] = useState(heroRoles[0]);
  const [selectedProject, setSelectedProject] =
    useState<ProjectCaseStudy | null>(null);
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(
    null,
  );
  const [showCvModal, setShowCvModal] = useState(false);

  // Pure-Typography Universe Preloader: fast (~1.15s) for LCP, once per session
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setLoaderDone(true);
      return;
    }

    try {
      if (window.sessionStorage.getItem("jirameth_intro_seen") === "1") {
        setLoaderDone(true);
        return;
      }
      window.sessionStorage.setItem("jirameth_intro_seen", "1");
    } catch {
      // ignore storage errors in private mode
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    let pageLoaded = document.readyState === "complete";
    let minElapsed = false;
    let exited = false;
    let finishTimer: ReturnType<typeof setTimeout> | undefined;

    const triggerExit = () => {
      if (exited) return;
      exited = true;
      setLoaderExiting(true);
      document.body.style.overflow = prevOverflow;
      finishTimer = setTimeout(() => {
        setLoaderDone(true);
      }, 520);
    };

    const onLoad = () => {
      pageLoaded = true;
      if (minElapsed) triggerExit();
    };

    if (!pageLoaded) {
      window.addEventListener("load", onLoad, { once: true });
    }

    const minTimer = setTimeout(() => {
      minElapsed = true;
      if (pageLoaded) triggerExit();
    }, 1150);

    const maxTimer = setTimeout(() => {
      triggerExit();
    }, 1900);

    return () => {
      clearTimeout(minTimer);
      clearTimeout(maxTimer);
      if (finishTimer) clearTimeout(finishTimer);
      window.removeEventListener("load", onLoad);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  useEffect(() => {
    let rafId = 0;

    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const currentY = Math.max(window.scrollY, 0);
        const doc = document.documentElement;
        const maxScroll = doc.scrollHeight - window.innerHeight;
        const progress =
          maxScroll > 0 ? Math.min(Math.max(currentY / maxScroll, 0), 1) : 0;

        // Direct DOM update — zero React re-renders while scrolling
        if (progressBarRef.current) {
          progressBarRef.current.style.transform = `scaleX(${progress})`;
        }

        const nextScrolled = currentY > 28;
        if (nextScrolled !== isScrolledRef.current) {
          isScrolledRef.current = nextScrolled;
          setIsScrolled(nextScrolled);
        }

        const delta = currentY - lastScrollY.current;
        let nextVisible = navVisibleRef.current;

        if (currentY < 64) {
          nextVisible = true;
          lastScrollY.current = currentY;
        } else if (delta > 14) {
          nextVisible = false;
          lastScrollY.current = currentY;
        } else if (delta < -14) {
          nextVisible = true;
          lastScrollY.current = currentY;
        }

        if (nextVisible !== navVisibleRef.current) {
          navVisibleRef.current = nextVisible;
          setNavVisible(nextVisible);
        }
      });
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  // One-shot IntersectionObserver scroll reveals (maheshdarapureddy.in feel)
  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    );
    if (elements.length === 0) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof IntersectionObserver === "undefined"
    ) {
      elements.forEach((el) => el.classList.add("sr-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const target = entry.target as HTMLElement;
          const delay = Number(target.dataset.delay ?? 0);
          if (delay > 0) {
            target.style.transitionDelay = `${delay}ms`;
          }
          target.classList.add("sr-visible");
          window.setTimeout(() => {
            target.style.transitionDelay = "";
          }, delay + 680);
          observer.unobserve(target);
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -48px 0px",
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const isModalOpen = Boolean(selectedProject || selectedCert || showCvModal);
    if (!isModalOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
        setSelectedCert(null);
        setShowCvModal(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject, selectedCert, showCvModal]);

  // Smooth typewriter cycling for Hero terminal role line
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let roleIndex = 0;
    let charIndex = heroRoles[0].length;
    let isDeleting = false;
    let timerId: ReturnType<typeof setTimeout>;

    const tick = () => {
      const currentFull = heroRoles[roleIndex];

      if (!isDeleting) {
        if (charIndex < currentFull.length) {
          charIndex += 1;
          setTypedRole(currentFull.slice(0, charIndex));
          timerId = setTimeout(tick, 45);
        } else {
          isDeleting = true;
          timerId = setTimeout(tick, 2400);
        }
      } else {
        if (charIndex > 0) {
          charIndex -= 1;
          setTypedRole(currentFull.slice(0, charIndex));
          timerId = setTimeout(tick, 24);
        } else {
          isDeleting = false;
          roleIndex = (roleIndex + 1) % heroRoles.length;
          timerId = setTimeout(tick, 260);
        }
      }
    };

    timerId = setTimeout(() => {
      isDeleting = true;
      tick();
    }, 2600);

    return () => clearTimeout(timerId);
  }, []);

  const handlePortraitMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = portraitCardRef.current;
    const glare = portraitGlareRef.current;
    if (!card) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    const rotateY = (x - 0.5) * 14; // -7deg to +7deg
    const rotateX = (0.5 - y) * 14; // -7deg to +7deg

    card.style.transform = `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(0, -4px, 0)`;

    if (glare) {
      glare.style.opacity = "1";
      glare.style.background = `radial-gradient(circle at ${(x * 100).toFixed(1)}% ${(y * 100).toFixed(1)}%, rgba(180, 214, 255, 0.26) 0%, rgba(130, 180, 248, 0.08) 36%, transparent 70%)`;
    }
  };

  const handlePortraitLeave = () => {
    const card = portraitCardRef.current;
    const glare = portraitGlareRef.current;
    if (card) {
      card.style.transform = "rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)";
    }
    if (glare) {
      glare.style.opacity = "0";
    }
  };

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

  const visualCertificates = portfolioData.certifications.filter(
    (c) => Boolean(c.imagePath),
  );
  const otherActivities = portfolioData.certifications.filter(
    (c) => !c.imagePath,
  );

  return (
    <div id="top" className="relative min-h-screen w-full text-white">
      {/* Accessible Skip Link for keyboard & screen-reader users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-[10px] focus:border focus:border-[#82b4f8]/60 focus:bg-[#0b1730] focus:px-4 focus:py-2 focus:text-[13px] focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      {/* Laocoon-inspired WebGL Liquid-Metal Shader + Drifting Sparks */}
      <LaocoonBackground />

      {/* Universe-Themed Glowing Character-Reveal Preloader (nikhileshraju.me inspired) */}
      {!loaderDone && (
        <div
          aria-live="polite"
          aria-label="Loading portfolio"
          className={`fixed inset-0 z-[60] flex flex-col items-center justify-center overflow-hidden bg-[#03050b] px-6 transition-[opacity,transform] duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            loaderExiting
              ? "pointer-events-none scale-[1.03] opacity-0"
              : "scale-100 opacity-100"
          }`}
        >
          {/* Cosmic Nebula Glow + Starfield */}
          <div
            aria-hidden="true"
            className="universe-stars-bg pointer-events-none absolute inset-0 opacity-85"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(27,54,93,0.55)_0%,rgba(14,28,56,0.2)_48%,transparent_72%)]"
          />

          {/* Pure Cinema-Scale Unbounded Wordmark Reveal */}
          <div className="relative z-10 flex items-center justify-center px-4 text-center">
            <div className="font-logo text-[40px] font-bold leading-none tracking-[-0.02em] sm:text-[64px] md:text-[80px] lg:text-[96px]">
              {"JIRAMETH".split("").map((char, idx) => (
                <span
                  key={idx}
                  className="loader-char"
                  style={{ animationDelay: `${idx * 75}ms, ${620 + idx * 35}ms` }}
                >
                  {char}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Top Scroll Progress Bar (GPU-driven via ref, zero re-renders) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-white/[0.04]"
      >
        <div
          ref={progressBarRef}
          className="scroll-progress-bar h-full w-full"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      {/* Full-Width Smooth GPU Auto-Hide Top Navbar (Desktop + Clean Mobile Menu) */}
      <header
        className="site-navbar-shell fixed inset-x-0 top-0 z-40"
        style={{
          transform:
            navVisible || mobileMenuOpen
              ? "translate3d(0, 0, 0)"
              : "translate3d(0, -100%, 0)",
          opacity: navVisible || mobileMenuOpen ? 1 : 0,
          pointerEvents: navVisible || mobileMenuOpen ? "auto" : "none",
        }}
      >
        {/* Separate backdrop layer that fades smoothly without toggling backdrop-filter */}
        <div
          aria-hidden="true"
          className="site-navbar-bg pointer-events-none absolute inset-0 transition-opacity duration-500 ease-out"
          style={{ opacity: isScrolled || mobileMenuOpen ? 1 : 0 }}
        />

        <div className="relative mx-auto flex h-20 w-full max-w-[1280px] items-center justify-between gap-6 px-6 sm:px-10 lg:px-12">
          <a
            href="#top"
            onClick={() => setMobileMenuOpen(false)}
            className="roll-link font-logo shrink-0 text-[18px] font-bold tracking-[-0.02em] text-white sm:text-[21px]"
          >
            <RollingText text="JIRAMETH" />
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-6 md:flex lg:gap-9 xl:gap-11"
          >
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="roll-link font-mono-meta whitespace-nowrap py-1 text-[13px] font-medium tracking-[0.12em] text-[#d4d4d4] lg:text-[13.5px]"
              >
                <RollingText text={item.label} />
              </a>
            ))}
          </nav>

          {/* Mobile Menu Toggle (< md) */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-[10px] border border-white/15 bg-white/[0.04] text-white transition-colors duration-150 hover:border-[#82b4f8]/50 hover:bg-[#1B365D]/40 md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" strokeWidth={1.7} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.7} />
            )}
          </button>
        </div>

        {/* Mobile Dropdown Panel */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="relative border-t border-white/10 bg-[#080c16]/95 px-6 py-4 md:hidden"
          >
            <ul className="space-y-1">
              {navLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="font-mono-meta flex items-center justify-between rounded-[10px] px-3 py-2.5 text-[13px] font-medium tracking-[0.12em] text-[#d4d4d4] transition-colors duration-150 hover:bg-white/[0.06] hover:text-white"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight
                      className="h-4 w-4 text-[#82b4f8]"
                      strokeWidth={1.6}
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>

      {/* Fixed Right-Edge Quick Social Dock on wide desktops */}
      <aside
        aria-label="Quick links"
        className="social-dock fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-1.5 rounded-[14px] p-1.5 2xl:flex"
      >
        <a
          href={portfolioData.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          title="GitHub"
          className="flex h-10 w-10 items-center justify-center rounded-[10px] text-[#cbcbcb] transition-colors duration-150 hover:bg-[#1B365D] hover:text-white"
        >
          <Github className="h-4 w-4" strokeWidth={1.6} />
        </a>
        <a
          href={`mailto:${portfolioData.email}`}
          aria-label="Email"
          title="Email"
          className="flex h-10 w-10 items-center justify-center rounded-[10px] text-[#cbcbcb] transition-colors duration-150 hover:bg-[#1B365D] hover:text-white"
        >
          <Mail className="h-4 w-4" strokeWidth={1.6} />
        </a>
        <button
          type="button"
          onClick={() => setShowCvModal(true)}
          aria-label="View CV"
          title="View CV"
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-[10px] text-[#cbcbcb] transition-colors duration-150 hover:bg-[#1B365D] hover:text-white"
        >
          <FileText className="h-4 w-4" strokeWidth={1.6} />
        </button>
      </aside>

      {/* ZONE 1: FULL-SCREEN HERO STAGE (100svh so marquee stays cleanly below the fold) */}
      <section className="hero-stage enter-fade relative z-10 flex min-h-[100svh] w-full flex-col justify-center px-6 pb-16 pt-28 sm:px-10 lg:px-12">
        <div className="mx-auto w-full max-w-[1280px]">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
            {/* Left Stack (7 cols) */}
            <div className="lg:col-span-7">
              <a
                href="#contact"
                className="status-pill-glow inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-[12px] font-medium text-[#e5f8ee]"
              >
                <span className="relative flex h-2.5 w-2.5 shrink-0">
                  <span
                    className="status-dot-ripple absolute inline-flex h-full w-full rounded-full bg-[#4cc38a]"
                    aria-hidden="true"
                  />
                  <span
                    className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#4cc38a] shadow-[0_0_10px_#4cc38a]"
                    aria-hidden="true"
                  />
                </span>
                <span>{portfolioData.status}</span>
              </a>

              <div className="font-mono-meta mt-7 text-[13px] tracking-[0.14em] text-[#82b4f8]">
                // hello world, I&apos;m
              </div>

              <h1 className="mt-3 text-[52px] font-bold leading-[1.06] tracking-[-0.035em] sm:text-[68px] xl:text-[84px]">
                <span className="block text-white">Jirameth</span>
                <span className="block bg-gradient-to-r from-[#5b94eb] via-[#82b4f8] to-[#d6e9ff] bg-clip-text pb-2 text-transparent">
                  Juikumjorn
                </span>
              </h1>

              {/* Live Cycling Terminal Role Line */}
              <p className="font-mono-meta mt-5 flex min-h-[28px] items-center text-[15px] text-[#d6e4f8] sm:text-[17px]">
                <span className="mr-2.5 text-[#82b4f8]">&gt;_</span>
                <span>{typedRole}</span>
                <span className="terminal-cursor" aria-hidden="true" />
              </p>

              <p className="mt-5 max-w-[38rem] text-[15px] leading-[1.75] text-[#cbcbcb] sm:text-[16px]">
                {portfolioData.summary}
              </p>

              {/* Sharp Developer CTAs */}
              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => setShowCvModal(true)}
                  className="btn-primary inline-flex h-12 cursor-pointer items-center gap-2 px-7 text-[14px] font-medium"
                >
                  <FileText className="h-4 w-4" strokeWidth={1.6} />
                  <span>View CV</span>
                </button>

                <a
                  href={portfolioData.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary inline-flex h-12 items-center gap-2 px-6 text-[14px] font-medium"
                >
                  <Github className="h-4 w-4 text-[#e5e5e5]" strokeWidth={1.6} />
                  <span>GitHub</span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#9e9e9e]"
                    strokeWidth={1.6}
                  />
                </a>
              </div>
            </div>

            {/* Right Visual Column (5 cols): Interactive 3D Tilt Portrait + Glare + Floating Parallax Badges */}
            <div className="portrait-3d-stage flex justify-center lg:col-span-5 lg:justify-end">
              <div
                ref={portraitCardRef}
                onMouseMove={handlePortraitMove}
                onMouseLeave={handlePortraitLeave}
                className="portrait-3d-card artwork-frame relative w-full max-w-[350px] rounded-[22px] border border-[#82b4f8]/25 bg-[#181818] sm:max-w-[385px] lg:max-w-[410px]"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[21px]">
                  <img
                    src={portfolioData.avatarPath}
                    alt={portfolioData.name}
                    fetchPriority="high"
                    decoding="async"
                    className="portrait-3d-img h-full w-full object-cover object-top"
                  />
                  {/* Dynamic Specular Light Glare following cursor */}
                  <div
                    ref={portraitGlareRef}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
                  />
                </div>

                <div className="floating-badge portrait-3d-badge font-mono-meta absolute left-3.5 top-3.5 rounded-[10px] px-3 py-1.5 text-[12px] text-[#82b4f8]">
                  &lt;ML / Software&gt;
                </div>

                <div className="floating-badge portrait-3d-badge font-mono-meta absolute bottom-3.5 right-3.5 flex items-center gap-2 rounded-[10px] px-3 py-1.5 text-[12px] text-white">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[#4cc38a]"
                    aria-hidden="true"
                  />
                  <span>Year 3 · CS</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Subtle Bottom Scroll Cue inside 100svh Hero */}
        <a
          href="#about"
          aria-label="Scroll to About me"
          className="font-mono-meta absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-white/40 transition-colors duration-200 hover:text-white/80 sm:inline-flex"
        >
          <span>Scroll</span>
          <span className="scroll-cue-bob text-[#82b4f8]">↓</span>
        </a>
      </section>

      {/* MAIN FULL-BLEED SECTIONS */}
      <main id="main-content" className="relative z-10 w-full">
        {/* BIG FAINT EDITORIAL MARQUEE BETWEEN HERO & ABOUT ME (nikhileshraju.me style) */}
        <div aria-hidden="true" className="relative w-full py-4">
          <div className="marquee-mask overflow-hidden py-6 sm:py-8">
            <div className="marquee-track items-center">
              {[0, 1].map((dup) => (
                <div
                  key={dup}
                  aria-hidden={dup === 1 ? true : undefined}
                  className="flex shrink-0 items-center"
                >
                  {heroMarqueeItems.map((item) => (
                    <span
                      key={`${dup}-${item}`}
                      className="inline-flex items-center whitespace-nowrap"
                    >
                      <span className="px-7 py-1 text-[36px] font-semibold leading-[1.3] tracking-[-0.025em] text-white/[0.14] sm:px-9 sm:text-[50px] lg:text-[60px]">
                        {item}
                      </span>
                      <span className="text-[22px] text-[#82b4f8]/35 sm:text-[28px]">
                        ✦
                      </span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ZONE 1.5: ABOUT ME (International Editorial 2-Column Split) */}
        <section
          id="about"
          className="band-subtle scroll-mt-20 px-6 pb-12 pt-16 sm:px-10 lg:px-12 lg:pb-14 lg:pt-20"
        >
          <div className="mx-auto w-full max-w-[1280px]">
            <div data-reveal="up" className="text-center">
              <div className="font-mono-meta text-[13px] text-[#82b4f8]">
                Get to know me
              </div>
              <h2 className="mt-2 text-[32px] font-semibold leading-[1.15] tracking-[-0.02em] text-white sm:text-[40px]">
                About me
              </h2>
              <div className="mx-auto mt-3 h-1 w-14 rounded-full bg-gradient-to-r from-[#1B365D] to-[#82b4f8]" />
            </div>

            <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Column (7 cols): Who I Am + How I Work (Natural compact spacing, zero empty gap) */}
              <div
                data-reveal="left"
                data-delay="80"
                className="lg:col-span-7"
              >
                <p className="text-[20px] font-medium leading-[1.45] tracking-[-0.015em] text-white sm:text-[24px]">
                  An iterative builder who likes solving real-world problems
                  step by step—from raw data to practical, working software.
                </p>

                <p className="mt-4 text-[15px] leading-[1.75] text-[#cbcbcb] sm:text-[16px]">
                  I learn best by building things hands-on, measuring what
                  works, and refining the details until the system is clean and
                  dependable. Right now I&apos;m looking for an internship where
                  I can contribute to real engineering work and grow alongside
                  an experienced team.
                </p>

                {/* 3 Working-Style Principles (tight natural rhythm, no dividers) */}
                <div className="mt-7 space-y-3.5">
                  {[
                    {
                      num: "01",
                      title: "Iterative mindset",
                      desc: "Start with a working baseline, test with real inputs, and refine step by step.",
                    },
                    {
                      num: "02",
                      title: "Detail-oriented",
                      desc: "Pay close attention to clean data preparation, structured design, and readable code.",
                    },
                    {
                      num: "03",
                      title: "Practical engineering",
                      desc: "Choose simple, reliable solutions that work well in real conditions over over-engineering.",
                    },
                  ].map((item, idx) => (
                    <div
                      key={item.num}
                      data-reveal="up"
                      data-delay={String(120 + idx * 70)}
                      className="flex items-baseline gap-3.5"
                    >
                      <span className="font-mono-meta w-6 shrink-0 text-[12px] text-[#82b4f8]">
                        {item.num}
                      </span>
                      <div className="min-w-0 flex-1 text-[14px] leading-[1.6]">
                        <span className="font-semibold text-white">
                          {item.title}
                        </span>
                        <span className="text-[#9e9e9e]"> — </span>
                        <span className="text-[#cbcbcb]">{item.desc}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column (5 cols): Languages (animated bars) & Availability */}
              <div
                data-reveal="right"
                data-delay="120"
                className="space-y-4 lg:col-span-5"
              >
                <div className="dark-card dark-card-interactive p-6">
                  <div className="flex items-center gap-2 text-[11px] font-medium text-[#82b4f8]">
                    <Languages
                      className="h-4 w-4 shrink-0"
                      strokeWidth={1.6}
                    />
                    <span className="font-mono-meta uppercase tracking-[0.14em]">
                      Languages
                    </span>
                  </div>

                  <div className="mt-4 space-y-3.5">
                    {[
                      { name: "Thai", level: "Native", pct: "100%", delay: 260 },
                      {
                        name: "English",
                        level: "Intermediate",
                        pct: "68%",
                        delay: 420,
                      },
                      {
                        name: "Japanese",
                        level: "Basic (Listening & Speaking)",
                        pct: "28%",
                        delay: 580,
                      },
                    ].map((lang) => (
                      <div key={lang.name}>
                        <div className="flex items-baseline justify-between gap-3 text-[14px]">
                          <span className="font-medium text-white">
                            {lang.name}
                          </span>
                          <span className="font-mono-meta text-right text-[12px] text-[#9e9e9e]">
                            {lang.level}
                          </span>
                        </div>
                        <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.07]">
                          <div
                            className="lang-bar-fill h-full rounded-full bg-gradient-to-r from-[#1B365D] to-[#82b4f8]"
                            style={{
                              width: lang.pct,
                              transitionDelay: `${lang.delay}ms`,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="dark-card dark-card-interactive p-5 sm:p-6">
                  <div className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[#82b4f8]">
                    Currently seeking
                  </div>
                  <div className="mt-1.5 text-[16px] font-semibold text-white">
                    ML / Software Engineering Internship
                  </div>
                  <p className="mt-1 text-[13px] leading-[1.6] text-[#9e9e9e]">
                    Open to hands-on roles in model training, backend APIs, or
                    full-stack software development.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* ZONE 2: SELECTED PROJECTS — Open Editorial Zig-Zag Showcase (No outer boxes, no filter) */}
        <section
          id="projects"
          className="scroll-mt-20 px-6 pb-16 pt-12 sm:px-10 lg:px-12 lg:pb-20 lg:pt-14"
        >
          <div className="mx-auto w-full max-w-[1280px]">
            <div data-reveal="up" className="text-center">
              <div className="font-mono-meta text-[13px] text-[#82b4f8]">
                Portfolio
              </div>
              <h2 className="mt-2 text-[32px] font-semibold leading-[1.15] tracking-[-0.02em] text-white sm:text-[40px]">
                Selected projects
              </h2>
              <div className="mx-auto mt-3 h-1 w-14 rounded-full bg-gradient-to-r from-[#1B365D] to-[#82b4f8]" />
            </div>

            <div className="mt-14 space-y-16 lg:space-y-20">
              {/* PROJECT 1 (FEATURED): EVSense TH — Text Left / Visual Right */}
              <article
                data-reveal="up"
                data-delay="60"
                className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12"
              >
                <div className="lg:col-span-6">
                  <div className="flex flex-wrap items-center gap-2 text-[12px]">
                    <span className="font-mono-meta text-[#82b4f8]">
                      &lt; {portfolioData.featuredProject.badge} &gt;
                    </span>
                    <span className="text-[#9e9e9e]" aria-hidden="true">
                      ·
                    </span>
                    <span className="font-mono-meta text-[#9e9e9e]">
                      {portfolioData.featuredProject.period}
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-[28px] font-semibold leading-[1.2] tracking-[-0.015em] text-white sm:text-[34px]">
                    {portfolioData.featuredProject.name}
                  </h3>
                  <p className="font-mono-meta mt-1.5 text-[13px] text-[#82b4f8]">
                    {portfolioData.featuredProject.subtitle}
                  </p>

                  <p className="mt-4 text-[15px] leading-[1.7] text-[#cbcbcb]">
                    {portfolioData.featuredProject.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {portfolioData.featuredProject.tech.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/8 bg-white/[0.04] px-3 py-1 text-[12px] text-[#cbcbcb]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedProject(portfolioData.featuredProject)
                      }
                      className="btn-primary inline-flex h-10 cursor-pointer items-center gap-1.5 px-5 text-[13px] font-medium"
                    >
                      <span>Case study</span>
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
                    </button>
                  </div>
                </div>

                {/* Right: Matching macOS Browser Frame (identical height & colored traffic lights) */}
                <div className="lg:col-span-6">
                  <div className="artwork-frame artwork-frame-hover overflow-hidden rounded-[14px] border border-white/10 bg-[#181818]">
                    <div className="flex items-center justify-between border-b border-white/8 bg-[#1f1f1f] px-4 py-2.5">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]/80" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]/80" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]/80" />
                      </div>
                      <span className="font-mono-meta max-w-[260px] truncate rounded-full bg-black/35 px-3 py-0.5 text-[11px] text-[#b3b3b3]">
                        evsense-th · omoda-c5-ev-2026
                      </span>
                      <span className="w-8" />
                    </div>
                    <div className="aspect-[16/10] w-full overflow-hidden bg-[#121212]">
                      <img
                        src={portfolioData.featuredProject.image}
                        alt="OMODA C5 EV 2026 Case Study"
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              </article>

              {/* PROJECTS 2 & 3: Alternating Zig-Zag Open Editorial Showcase (no dividers) */}
              {portfolioData.projects.map((project, index) => {
                const visualFirst = index % 2 === 0;
                return (
                  <article
                    key={project.id}
                    data-reveal="up"
                    data-delay="80"
                    className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12"
                  >
                    {/* Visual Column (mobile: always below title/copy; desktop: alternating zig-zag) */}
                    <div
                      className={`order-2 lg:col-span-6 ${
                        visualFirst ? "lg:order-1" : "lg:order-2"
                      }`}
                    >
                      <div className="artwork-frame artwork-frame-hover overflow-hidden rounded-[14px] border border-white/10 bg-[#181818]">
                        <div className="flex items-center justify-between border-b border-white/8 bg-[#1f1f1f] px-4 py-2.5">
                          <div className="flex items-center gap-1.5">
                            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]/80" />
                            <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]/80" />
                            <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]/80" />
                          </div>
                          <span className="font-mono-meta max-w-[260px] truncate rounded-full bg-black/35 px-3 py-0.5 text-[11px] text-[#b3b3b3]">
                            {getDisplayHost(project.liveUrl ?? project.url)}
                          </span>
                          <span className="w-8" />
                        </div>
                        <div className="aspect-[16/10] w-full overflow-hidden bg-[#121212]">
                          <img
                            src={project.image}
                            alt={project.name}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover object-top"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Copy & Actions Column (mobile: always above image; desktop: alternating zig-zag) */}
                    <div
                      className={`order-1 lg:col-span-6 ${
                        visualFirst ? "lg:order-2" : "lg:order-1"
                      }`}
                    >
                      <div className="flex flex-wrap items-center gap-2 text-[12px]">
                        <span className="font-mono-meta text-[#82b4f8]">
                          &lt; {project.badge} &gt;
                        </span>
                        <span className="text-[#9e9e9e]" aria-hidden="true">
                          ·
                        </span>
                        <span className="font-mono-meta text-[#9e9e9e]">
                          {project.period}
                        </span>
                      </div>

                      <h3 className="mt-2.5 text-[28px] font-semibold leading-[1.2] tracking-[-0.015em] text-white sm:text-[34px]">
                        {project.name}
                      </h3>

                      <div className="font-mono-meta mt-1.5 text-[13px] text-[#82b4f8]">
                        {project.highlight}
                      </div>

                      <p className="mt-4 text-[15px] leading-[1.7] text-[#cbcbcb]">
                        {project.description}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="rounded-full border border-white/8 bg-white/[0.04] px-3 py-1 text-[12px] text-[#cbcbcb]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="mt-6 flex flex-wrap items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="btn-primary inline-flex h-10 cursor-pointer items-center px-5 text-[13px] font-medium"
                        >
                          Case study
                        </button>
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-secondary inline-flex h-10 items-center gap-1.5 px-4 text-[13px] font-medium"
                          >
                            <Globe
                              className="h-3.5 w-3.5 text-[#cbcbcb]"
                              strokeWidth={1.6}
                            />
                            <span>Live demo</span>
                          </a>
                        )}
                        {project.url && (
                          <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-secondary inline-flex h-10 items-center gap-1.5 px-4 text-[13px] font-medium"
                          >
                            <Github
                              className="h-3.5 w-3.5 text-[#cbcbcb]"
                              strokeWidth={1.6}
                            />
                            <span>GitHub</span>
                            <ArrowUpRight
                              className="h-3.5 w-3.5 text-[#9e9e9e]"
                              strokeWidth={1.6}
                            />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* DOUBLE TILTED COUNTER-SCROLLING RIBBONS BEFORE SKILLS (Lewis Hadden style) */}
        <div
          aria-hidden="true"
          className="relative w-full overflow-hidden py-4 sm:py-5"
        >
          <div className="skills-tilted-band space-y-3">
            {/* Band A: Leftward Display Strip */}
            <div className="marquee-strip-band-a marquee-hover-pause py-3">
              <div className="marquee-mask overflow-hidden py-1">
                <div className="marquee-track-slow items-center">
                  {[0, 1].map((dup) => (
                    <div
                      key={dup}
                      aria-hidden={dup === 1 ? true : undefined}
                      className="flex shrink-0 items-center"
                    >
                      {[
                        "Python",
                        "FastAPI",
                        "TensorFlow & Keras",
                        "OpenCV",
                        "SQL & SQLite",
                        "XGBoost & LightGBM",
                        "Full-Stack Web",
                        "Data Pipelines",
                      ].map((item, idx) => {
                        const isAlt = idx % 2 === 1;
                        return (
                          <span
                            key={`${dup}-${item}`}
                            className="inline-flex items-center whitespace-nowrap"
                          >
                            <span
                              className={`px-6 text-[clamp(1.2rem,2.3vw,1.85rem)] leading-[1.35] tracking-[-0.025em] ${
                                isAlt
                                  ? "font-normal text-[#82b4f8]"
                                  : "font-semibold text-[#eef4ff]"
                              }`}
                            >
                              {item}
                            </span>
                            <span className="marquee-sep-glow text-[0.85rem]">
                              ✦
                            </span>
                          </span>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Band B: Rightward Uppercase Mono Strip */}
            <div className="marquee-strip-band-b marquee-hover-pause py-2.5">
              <div className="marquee-mask overflow-hidden py-0.5">
                <div className="marquee-track-reverse items-center">
                  {[0, 1].map((dup) => (
                    <div
                      key={dup}
                      aria-hidden={dup === 1 ? true : undefined}
                      className="flex shrink-0 items-center"
                    >
                      {marqueeBandBItems.map((item) => (
                        <span
                          key={`${dup}-${item}`}
                          className="inline-flex items-center whitespace-nowrap"
                        >
                          <span className="font-mono-meta px-5 text-[13px] font-medium uppercase tracking-[0.2em] text-[#c2d4ec]">
                            {item}
                          </span>
                          <span className="font-mono-meta text-[13px] text-[#82b4f8]">
                            /
                          </span>
                        </span>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ZONE 3: TECHNICAL SKILLS */}
        <section
          id="skills"
          className="scroll-mt-20 px-6 py-10 sm:px-10 lg:px-12 lg:py-12"
        >
          <div className="mx-auto w-full max-w-[1280px]">
            <div data-reveal="up" className="text-center">
              <div className="font-mono-meta text-[13px] text-[#82b4f8]">
                Expertise
              </div>
              <h2 className="mt-2 text-[30px] font-semibold leading-[1.15] tracking-[-0.02em] text-white sm:text-[38px]">
                Technical skills
              </h2>
              <div className="mx-auto mt-3 h-1 w-14 rounded-full bg-gradient-to-r from-[#1B365D] to-[#82b4f8]" />
            </div>

            {/* Interactive 3D Sapphire Planet with Orbiting Skills */}
            <div data-reveal="scale" data-delay="80" className="-mt-6 sm:-mt-10">
              <SkillOrbitGlobe />
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {portfolioData.skillGroups.map((group, idx) => (
                <div
                  key={group.title}
                  data-reveal="up"
                  data-delay={String(idx * 80)}
                  className="dark-card dark-card-interactive p-6 sm:p-7"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-[16px] font-semibold text-white">
                      {group.title}
                    </h3>
                    <span className="font-mono-meta text-[12px] text-[#9e9e9e]">
                      {group.items.length} tools
                    </span>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2.5">
                    {group.items.map((skill) => (
                      <div
                        key={skill.name}
                        className="dark-nested dark-nested-hover inline-flex items-center gap-2.5 px-3.5 py-2.5 text-[13px] text-white"
                      >
                        {skill.iconUrl ? (
                          <img
                            src={skill.iconUrl}
                            alt=""
                            aria-hidden="true"
                            loading="lazy"
                            decoding="async"
                            className="h-4 w-4 shrink-0 object-contain"
                          />
                        ) : "fallbackIcon" in skill &&
                          skill.fallbackIcon === "database" ? (
                          <Database
                            className="h-4 w-4 shrink-0 text-[#82b4f8]"
                            strokeWidth={1.6}
                          />
                        ) : (
                          <Workflow
                            className="h-4 w-4 shrink-0 text-[#82b4f8]"
                            strokeWidth={1.6}
                          />
                        )}
                        <span>{skill.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ZONE 4: EDUCATION — Split-Rail Vertical Timeline */}
        <section
          id="education"
          className="band-subtle scroll-mt-20 px-6 py-10 sm:px-10 lg:px-12 lg:py-12"
        >
          <div className="mx-auto w-full max-w-[1280px]">
            <div data-reveal="up" className="text-center">
              <div className="font-mono-meta text-[13px] text-[#82b4f8]">
                Academic background
              </div>
              <h2 className="mt-2 text-[30px] font-semibold leading-[1.15] tracking-[-0.02em] text-white sm:text-[38px]">
                Education
              </h2>
              <div className="mx-auto mt-3 h-1 w-14 rounded-full bg-gradient-to-r from-[#1B365D] to-[#82b4f8]" />
            </div>

            <div className="relative mt-10 space-y-6">
              <div
                aria-hidden="true"
                className="timeline-spine absolute bottom-4 left-[224px] top-4 hidden w-[2px] overflow-hidden md:block"
              >
                <div className="timeline-beam h-24 w-full" />
              </div>

              {portfolioData.education.map((edu, index) => (
                <div
                  key={edu.institution}
                  data-reveal="up"
                  data-delay={String(index * 110)}
                  className="grid grid-cols-1 gap-4 md:grid-cols-[200px_48px_1fr] md:items-start md:gap-0"
                >
                  {/* Left Rail: Mobile [Logo + Period], Desktop [Period above Logo right-aligned] */}
                  <div className="flex items-center gap-3 md:flex-col-reverse md:items-end md:pr-5 md:pt-2 md:text-right">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-[10px] bg-white p-1.5 shadow-sm md:h-12 md:w-12">
                      <img
                        src={edu.logo}
                        alt={edu.institution}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <span className="font-mono-meta whitespace-nowrap text-[13px] font-medium text-[#82b4f8]">
                      {edu.period}
                    </span>
                  </div>

                  {/* Center Rail: Timeline Node Dot */}
                  <div className="hidden justify-center pt-4 md:flex">
                    <span
                      className={`h-3.5 w-3.5 rounded-full border-2 ${
                        index === 0
                          ? "border-[#82b4f8] bg-[#1B365D] shadow-[0_0_12px_rgba(130,180,248,0.65)]"
                          : "border-white/30 bg-[#181818]"
                      }`}
                    />
                  </div>

                  {/* Right Rail: Elevated Education Card */}
                  <div className="dark-card dark-card-interactive p-6 sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-[18px] font-semibold text-white">
                        {edu.institution}
                      </h3>
                      {index === 0 && (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#4cc38a]/25 bg-[#4cc38a]/10 px-3 py-0.5 text-[11px] font-medium text-[#4cc38a]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#4cc38a]" />
                          Current
                        </span>
                      )}
                    </div>
                    <div className="mt-1 text-[14px] font-medium text-[#82b4f8]">
                      {edu.degree}
                    </div>
                    <p className="mt-3 text-[14px] leading-[1.65] text-[#cbcbcb]">
                      {edu.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ZONE 5: CERTIFICATIONS & ACTIVITIES (Direct Visual Certificate Gallery!) */}
        <section
          id="certifications"
          className="scroll-mt-20 px-6 py-10 sm:px-10 lg:px-12 lg:py-12"
        >
          <div className="mx-auto w-full max-w-[1280px]">
            <div data-reveal="up" className="text-center">
              <div className="font-mono-meta text-[13px] text-[#82b4f8]">
                Credentials
              </div>
              <h2 className="mt-2 text-[30px] font-semibold leading-[1.15] tracking-[-0.02em] text-white sm:text-[38px]">
                Certifications &amp; activities
              </h2>
              <div className="mx-auto mt-3 h-1 w-14 rounded-full bg-gradient-to-r from-[#1B365D] to-[#82b4f8]" />
            </div>

            {/* 2 Visual Certificate Cards shown directly on page */}
            <div className="mt-10 grid grid-cols-1 gap-7 lg:grid-cols-2">
              {visualCertificates.map((cert, idx) => (
                <article
                  key={cert.title}
                  data-reveal="scale"
                  data-delay={String(idx * 100)}
                  className="dark-card dark-card-interactive flex flex-col justify-between overflow-hidden p-5 sm:p-6"
                >
                  <div>
                    {/* Direct Certificate Image Preview (click to open full PDF) */}
                    {cert.imagePath && (
                      <button
                        type="button"
                        onClick={() => setSelectedCert(cert)}
                        className="artwork-frame group block w-full cursor-pointer overflow-hidden rounded-[12px] border border-white/10 bg-[#0d0d0d] text-left"
                      >
                        <div className="aspect-[1584/1224] w-full overflow-hidden">
                          <img
                            src={cert.imagePath}
                            alt={cert.title}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full scale-[1.015] object-cover object-center"
                          />
                        </div>
                      </button>
                    )}

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-meta text-[11px] uppercase tracking-[0.08em] text-[#82b4f8]">
                        {cert.issuer}
                      </span>
                      {cert.issued && (
                        <span className="font-mono-meta text-[12px] text-[#9e9e9e]">
                          Issued {cert.issued}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-1.5 text-[18px] font-semibold leading-[1.35] text-white">
                      {cert.title}
                    </h3>
                    <p className="mt-1 text-[13px] text-[#cbcbcb]">
                      {cert.meta}
                    </p>

                    {cert.credentialId && (
                      <div className="font-mono-meta mt-2 text-[12px] text-[#9e9e9e]">
                        Credential ID: {cert.credentialId}
                      </div>
                    )}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-white/8 pt-4">
                    {cert.pdfPath && (
                      <button
                        type="button"
                        onClick={() => setSelectedCert(cert)}
                        className="btn-primary inline-flex h-9 cursor-pointer items-center gap-1.5 px-4 text-[12px] font-medium"
                      >
                        <Award className="h-3.5 w-3.5" strokeWidth={1.6} />
                        <span>View full PDF</span>
                      </button>
                    )}
                    {cert.verifyUrl && (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary inline-flex h-9 items-center gap-1.5 px-4 text-[12px] font-medium"
                      >
                        <span>{cert.verifyLabel ?? "Verify"}</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 text-[#9e9e9e]"
                          strokeWidth={1.6}
                        />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>

            {/* Additional Activity Strip (Generative AI Hackathon & X Campus) */}
            {otherActivities.length > 0 && (
              <div data-reveal="up" data-delay="120" className="mt-6 space-y-4">
                {otherActivities.map((activity) => (
                  <div
                    key={activity.title}
                    className="dark-card dark-card-interactive flex flex-col items-start justify-between gap-3 p-5 sm:flex-row sm:items-center sm:px-6"
                  >
                    <div className="flex items-center gap-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-[#82b4f8]/20 bg-[#1B365D]/45 text-[#82b4f8]">
                        <Sparkles className="h-4 w-4" strokeWidth={1.6} />
                      </span>
                      <div>
                        <h3 className="text-[16px] font-semibold text-white">
                          {activity.title}
                        </h3>
                        <p className="mt-0.5 text-[13px] text-[#cbcbcb]">
                          {activity.meta}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono-meta rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] uppercase tracking-[0.08em] text-[#82b4f8]">
                      {activity.issuer}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* ZONE 6: BEYOND CODE & CONTACT */}
        <section
          id="contact"
          className="band-subtle scroll-mt-20 px-6 pb-14 pt-10 sm:px-10 lg:px-12 lg:pb-16 lg:pt-12"
        >
          <div className="mx-auto w-full max-w-[1280px]">
            <div data-reveal="up" className="text-center">
              <div className="font-mono-meta text-[13px] text-[#82b4f8]">
                Get in touch
              </div>
              <h2 className="mt-2 text-[30px] font-semibold leading-[1.15] tracking-[-0.02em] text-white sm:text-[38px]">
                Contact
              </h2>
              <div className="mx-auto mt-3 h-1 w-14 rounded-full bg-gradient-to-r from-[#1B365D] to-[#82b4f8]" />
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Left: Beyond Code Interests */}
              <div
                data-reveal="up"
                className="dark-card dark-card-interactive flex flex-col justify-between p-6 sm:p-8 lg:col-span-5"
              >
                <div>
                  <div className="font-mono-meta text-[12px] uppercase tracking-[0.14em] text-[#82b4f8]">
                    Personal
                  </div>
                  <h3 className="mt-1.5 text-[24px] font-semibold leading-[1.2] text-white">
                    Beyond code
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.6] text-[#9e9e9e]">
                    Outside of model training and software projects, here&apos;s
                    what keeps me inspired.
                  </p>

                  <div className="mt-6 grid grid-cols-2 gap-3">
                    {portfolioData.interests.map((item) => {
                      if (item.type === "logo") {
                        return (
                          <div
                            key={item.label}
                            className="group/interest dark-nested dark-nested-hover relative flex items-center gap-2.5 px-3.5 py-3 text-[13px] text-white"
                          >
                            {/* Stadium Cheer Easter Egg on Hover with Haaland Face */}
                            <span
                              aria-hidden="true"
                              className="haaland-cheer absolute -top-6 left-1/2 z-20 inline-flex w-max items-center gap-1.5 whitespace-nowrap rounded-full border border-[#6cabdd]/65 bg-[#0b1f38]/95 py-1 pl-1.5 pr-3.5 text-[11px] font-bold tracking-[0.02em] text-[#99d6ff] shadow-[0_8px_22px_rgba(108,171,221,0.45)]"
                            >
                              <img
                                src="/logos/haaland.avif"
                                alt=""
                                loading="lazy"
                                decoding="async"
                                className="h-5 w-5 shrink-0 rounded-full border border-[#99d6ff]/60 object-cover object-top"
                              />
                              <span>HAALAND!!!</span>
                            </span>
                            <img
                              src={item.logoUrl}
                              alt="Manchester City FC"
                              loading="lazy"
                              decoding="async"
                              className="interest-crest h-4 w-4 shrink-0 object-contain"
                            />
                            <span className="leading-tight">{item.label}</span>
                          </div>
                        );
                      }
                      if (item.icon === "ev") {
                        return (
                          <div
                            key={item.label}
                            className="group/interest dark-nested dark-nested-hover flex items-center gap-2.5 px-3.5 py-3 text-[13px] text-white"
                          >
                            <svg
                              viewBox="0 0 28 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth={1.6}
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                              className="h-5 w-5 shrink-0 overflow-visible text-[#82b4f8]"
                            >
                              {/* Exhaust smoke puffs behind tailpipe on hover */}
                              <circle
                                cx="4.5"
                                cy="15.5"
                                r="1.4"
                                fill="rgba(191, 224, 255, 0.85)"
                                stroke="none"
                                className="exhaust-puff-1"
                              />
                              <circle
                                cx="3.2"
                                cy="14.2"
                                r="1.7"
                                fill="rgba(130, 180, 248, 0.7)"
                                stroke="none"
                                className="exhaust-puff-2"
                              />
                              <circle
                                cx="5.2"
                                cy="16.2"
                                r="1.2"
                                fill="rgba(220, 238, 255, 0.75)"
                                stroke="none"
                                className="exhaust-puff-3"
                              />
                              {/* Side-profile car gliding right on hover */}
                              <g className="interest-ev">
                                <path d="M7 15.5h-1.2a1.2 1.2 0 0 1-1.2-1.2v-2.1c0-.7.5-1.3 1.2-1.5l2.3-.6 2.4-2.8c.4-.5 1-.8 1.7-.8h5.3c.7 0 1.4.3 1.8.9l2 2.6 1.7.5c.8.2 1.4.9 1.4 1.8v2a1.2 1.2 0 0 1-1.2 1.2H22" />
                                <circle cx="10.2" cy="16" r="2" />
                                <circle cx="19.8" cy="16" r="2" />
                                <path d="M12.2 16h5.6" />
                              </g>
                            </svg>
                            <span className="leading-tight">{item.label}</span>
                          </div>
                        );
                      }
                      const Icon = interestIcons[item.icon];
                      const animClass =
                        item.icon === "music"
                          ? "interest-music"
                          : "interest-tech";
                      return (
                        <div
                          key={item.label}
                          className="group/interest dark-nested dark-nested-hover flex items-center gap-2.5 px-3.5 py-3 text-[13px] text-white"
                        >
                          <Icon
                            className={`${animClass} h-4 w-4 shrink-0 text-[#82b4f8]`}
                            strokeWidth={1.6}
                          />
                          <span className="leading-tight">{item.label}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Right: Deep Navy Contact Anchor */}
              <div
                data-reveal="up"
                data-delay="100"
                className="contact-anchor-card flex flex-col justify-between p-6 sm:p-8 lg:col-span-7"
              >
                <div>
                  <div className="font-mono-meta text-[12px] uppercase tracking-[0.14em] text-[#82b4f8]">
                    Direct channels
                  </div>
                  <h3 className="mt-1.5 text-[24px] font-semibold leading-[1.2] text-white sm:text-[28px]">
                    Open for internship opportunities
                  </h3>
                  <p className="mt-2.5 max-w-xl text-[15px] leading-[1.6] text-[#cbcbcb]">
                    Looking for Machine Learning or Software Development
                    internship roles where I can contribute to real systems and
                    keep growing.
                  </p>
                </div>

                <div className="mt-6 space-y-1.5 border-t border-white/10 pt-5 text-[14px]">
                  {/* Email Row with Animated Opening Envelope Icon */}
                  <div className="group/contact flex h-11 items-center justify-between gap-2 rounded-[10px] px-3 transition-colors duration-150 hover:bg-white/[0.06]">
                    <a
                      href={`mailto:${portfolioData.email}`}
                      className="flex min-w-0 items-center gap-3 text-white"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.65}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        className="h-[18px] w-[18px] shrink-0 overflow-visible text-[#82b4f8]"
                      >
                        {/* Small letter peeking out on hover */}
                        <g className="contact-envelope-letter">
                          <rect
                            x="6"
                            y="5"
                            width="12"
                            height="8"
                            rx="1"
                            fill="rgba(130, 180, 248, 0.22)"
                            stroke="#bfe0ff"
                            strokeWidth="1.2"
                          />
                          <line
                            x1="8.5"
                            y1="8"
                            x2="15.5"
                            y2="8"
                            stroke="#bfe0ff"
                            strokeWidth="1.1"
                          />
                        </g>
                        {/* Envelope body */}
                        <rect x="2.5" y="6.5" width="19" height="13" rx="2.2" />
                        {/* Hinged top flap that opens on hover */}
                        <path
                          className="contact-envelope-flap"
                          d="M3.2 7.5 12 13.8 20.8 7.5"
                        />
                      </svg>
                      <span className="truncate">{portfolioData.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email"
                      className="inline-flex h-7 shrink-0 cursor-pointer items-center gap-1 rounded-[8px] border border-white/15 bg-black/35 px-3 text-[12px] text-[#cbcbcb] transition-colors duration-150 hover:border-[#82b4f8]/50 hover:text-white"
                    >
                      {copiedEmail ? (
                        <>
                          <Check
                            className="h-3.5 w-3.5 text-[#4cc38a]"
                            strokeWidth={1.75}
                          />
                          <span className="text-[#4cc38a]">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" strokeWidth={1.5} />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Phone Row with Ringing Handset + Sound Waves */}
                  <a
                    href={`tel:${portfolioData.phone}`}
                    className="group/contact flex h-11 items-center justify-between rounded-[10px] px-3 text-white transition-colors duration-150 hover:bg-white/[0.06]"
                  >
                    <span className="flex items-center gap-3">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.65}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        className="h-[18px] w-[18px] shrink-0 text-[#82b4f8]"
                      >
                        <path
                          className="contact-phone-icon"
                          d="M21 16.5v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.11 1.5h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 9.41a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 21 16.5Z"
                        />
                        <path
                          className="contact-phone-wave"
                          d="M14.5 3.5a6 6 0 0 1 6 6"
                          stroke="#bfe0ff"
                        />
                        <path
                          className="contact-phone-wave"
                          d="M14.5 7a2.5 2.5 0 0 1 2.5 2.5"
                          stroke="#bfe0ff"
                        />
                      </svg>
                      <span className="font-mono-meta">
                        {portfolioData.phone}
                      </span>
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-[#9e9e9e] transition-transform duration-200 group-hover/contact:-translate-y-0.5 group-hover/contact:translate-x-0.5 group-hover/contact:text-[#82b4f8]"
                      strokeWidth={1.6}
                    />
                  </a>

                  {/* GitHub Row with Tilting Icon + Animated Arrow */}
                  <a
                    href={portfolioData.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/contact flex h-11 items-center justify-between rounded-[10px] px-3 text-white transition-colors duration-150 hover:bg-white/[0.06]"
                  >
                    <span className="flex items-center gap-3">
                      <Github
                        className="contact-github-icon h-[18px] w-[18px] shrink-0 text-[#82b4f8]"
                        strokeWidth={1.65}
                      />
                      <span>github.com/{portfolioData.githubHandle}</span>
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-[#9e9e9e] transition-transform duration-200 group-hover/contact:-translate-y-0.5 group-hover/contact:translate-x-0.5 group-hover/contact:text-[#82b4f8]"
                      strokeWidth={1.6}
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FULL-BLEED FOOTER */}
      <footer className="relative z-10 w-full border-t border-white/8 bg-[#04060b]/70 px-6 py-7 text-[13px] text-[#9e9e9e] sm:px-10 lg:px-12">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-3 sm:flex-row">
          <span>
            © {new Date().getFullYear()} {portfolioData.name}
          </span>
          <div className="flex items-center gap-2">
            <a
              href={portfolioData.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-8 w-8 items-center justify-center rounded-[8px] border border-white/10 text-[#cbcbcb] transition-colors duration-150 hover:border-white/25 hover:text-white"
            >
              <Github className="h-4 w-4" strokeWidth={1.6} />
            </a>
            <a
              href={`mailto:${portfolioData.email}`}
              aria-label="Email"
              className="flex h-8 w-8 items-center justify-center rounded-[8px] border border-white/10 text-[#cbcbcb] transition-colors duration-150 hover:border-white/25 hover:text-white"
            >
              <Mail className="h-4 w-4" strokeWidth={1.6} />
            </a>
          </div>
        </div>
      </footer>

      {/* MODAL 1: PROJECT CASE STUDY */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="dark-modal max-h-[88vh] w-full max-w-2xl overflow-y-auto p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-[12px]">
                  <span className="rounded-full bg-[#1B365D] px-2.5 py-0.5 font-medium text-white">
                    {selectedProject.badge}
                  </span>
                  <span className="font-mono-meta text-[#9e9e9e]">
                    {selectedProject.period}
                  </span>
                </div>
                <h2
                  id="case-study-title"
                  className="mt-2.5 text-[24px] font-semibold leading-[1.2] text-white"
                >
                  {selectedProject.name}
                </h2>
                <p className="font-mono-meta mt-1 text-[12px] text-[#82b4f8]">
                  {selectedProject.highlight}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="btn-secondary flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center"
              >
                <X className="h-4 w-4 text-[#cbcbcb]" strokeWidth={1.5} />
              </button>
            </div>

            <div className="artwork-frame mt-5 overflow-hidden rounded-[10px] border border-white/10">
              <div className="aspect-[16/9] w-full overflow-hidden bg-[#121212]">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.name}
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>

            <div className="mt-5 space-y-4 text-[14px] leading-[1.6] text-[#cbcbcb]">
              <div className="dark-nested p-4">
                <div className="text-[12px] font-medium text-white">
                  Problem
                </div>
                <p className="mt-1">{selectedProject.caseStudy.problem}</p>
              </div>

              <div className="dark-nested p-4">
                <div className="text-[12px] font-medium text-white">
                  Approach &amp; architecture
                </div>
                <p className="mt-1">{selectedProject.caseStudy.approach}</p>
              </div>

              <div>
                <div className="text-[12px] font-medium text-white">
                  Key engineering highlights
                </div>
                <ul className="mt-2 list-disc space-y-1.5 pl-4 marker:text-[#82b4f8]">
                  {selectedProject.caseStudy.highlights.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[10px] border border-[#82b4f8]/20 bg-[#1B365D] p-4 text-white">
                <div className="text-[12px] font-medium text-white/80">
                  Key takeaway
                </div>
                <p className="mt-1">{selectedProject.caseStudy.takeaway}</p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-5">
              <div className="flex flex-wrap gap-1.5">
                {selectedProject.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/8 bg-white/[0.05] px-2.5 py-1 text-[12px] text-[#cbcbcb]"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-2">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary inline-flex h-9 items-center gap-2 px-4 text-[13px] font-medium"
                  >
                    <Globe
                      className="h-4 w-4 text-[#cbcbcb]"
                      strokeWidth={1.5}
                    />
                    <span>Live demo</span>
                  </a>
                )}
                {selectedProject.url && (
                  <a
                    href={selectedProject.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary inline-flex h-9 items-center gap-2 px-4 text-[13px] font-medium"
                  >
                    <Github className="h-4 w-4" strokeWidth={1.5} />
                    <span>View repository</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: CERTIFICATE PDF PREVIEW */}
      {selectedCert && selectedCert.pdfPath && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-preview-title"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="dark-modal flex h-[86vh] w-full max-w-4xl flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/8 px-5 py-3.5">
              <div className="min-w-0">
                <h2
                  id="cert-preview-title"
                  className="truncate text-[14px] font-medium text-white"
                >
                  {selectedCert.title}
                </h2>
                <p className="font-mono-meta text-[12px] text-[#9e9e9e]">
                  {selectedCert.issuer}
                  {selectedCert.issued ? ` · ${selectedCert.issued}` : ""}
                  {selectedCert.credentialId
                    ? ` · ID ${selectedCert.credentialId}`
                    : ""}
                </p>
              </div>

              <div className="flex items-center gap-2">
                {selectedCert.verifyUrl && (
                  <a
                    href={selectedCert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary inline-flex h-8 items-center gap-1.5 px-3.5 text-[12px] font-medium"
                  >
                    <span>{selectedCert.verifyLabel ?? "Verify"}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </a>
                )}
                <a
                  href={selectedCert.pdfPath}
                  download
                  className="btn-primary inline-flex h-8 items-center gap-1.5 px-3.5 text-[12px] font-medium"
                >
                  <Download className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <span>Download</span>
                </a>
                <a
                  href={selectedCert.pdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary inline-flex h-8 items-center gap-1.5 px-3.5 text-[12px] font-medium"
                >
                  <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <span>Open tab</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  aria-label="Close certificate preview"
                  className="btn-secondary flex h-8 w-8 cursor-pointer items-center justify-center"
                >
                  <X className="h-4 w-4 text-[#cbcbcb]" strokeWidth={1.5} />
                </button>
              </div>
            </div>

            <div className="flex-1 bg-[#121212] p-2 sm:p-3">
              <iframe
                src={`${selectedCert.pdfPath}#view=FitH`}
                title={selectedCert.title}
                className="h-full w-full rounded-[10px] border border-white/8 bg-white"
              />
            </div>
          </div>
        </div>
      )}

      {/* MODAL 3: CV PDF PREVIEW */}
      {showCvModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-preview-title"
          onClick={() => setShowCvModal(false)}
        >
          <div
            className="dark-modal flex h-[88vh] w-full max-w-4xl flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/8 px-5 py-3.5">
              <div>
                <h2
                  id="cv-preview-title"
                  className="text-[14px] font-medium text-white"
                >
                  {portfolioData.name} — CV
                </h2>
                <p className="font-mono-meta text-[12px] text-[#9e9e9e]">
                  A4 PDF · {portfolioData.role}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={portfolioData.cvPath}
                  download="Jirameth_Juikumjorn_CV.pdf"
                  className="btn-primary inline-flex h-8 items-center gap-1.5 px-3.5 text-[12px] font-medium"
                >
                  <Download className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <span>Download</span>
                </a>
                <a
                  href={portfolioData.cvPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary inline-flex h-8 items-center gap-1.5 px-3.5 text-[12px] font-medium"
                >
                  <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <span>Open tab</span>
                </a>
                <button
                  type="button"
                  onClick={() => setShowCvModal(false)}
                  aria-label="Close CV preview"
                  className="btn-secondary flex h-8 w-8 cursor-pointer items-center justify-center"
                >
                  <X className="h-4 w-4 text-[#cbcbcb]" strokeWidth={1.5} />
                </button>
              </div>
            </div>

            <div className="flex-1 bg-[#121212] p-2 sm:p-3">
              <iframe
                src={`${portfolioData.cvPath}#view=FitH`}
                title="Jirameth Juikumjorn CV PDF"
                className="h-full w-full rounded-[10px] border border-white/8 bg-white"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
