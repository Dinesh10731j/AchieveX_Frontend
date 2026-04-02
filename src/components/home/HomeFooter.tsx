"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";

type FooterLink = {
  label: string;
  reveal: string;
  href: string;
  external?: boolean;
};

const quickLinks: FooterLink[] = [
  { label: "Home", reveal: "Start Here", href: "/" },
  { label: "Mission", reveal: "What Drives Us", href: "/#mission" },
  { label: "About", reveal: "Our Story", href: "/about" },
  { label: "Dashboard", reveal: "Your Space", href: "/dashboard" },
];

const socialLinks: FooterLink[] = [
  { label: "X", reveal: "Live Updates", href: "https://x.com", external: true },
  { label: "LinkedIn", reveal: "Team Network", href: "https://linkedin.com", external: true },
  { label: "GitHub", reveal: "Open Ideas", href: "https://github.com", external: true },
];

const contactLinks: FooterLink[] = [
  { label: "hello@achievex.com", reveal: "General Inquiries", href: "mailto:hello@achievex.com" },
  { label: "partnerships@achievex.com", reveal: "Partnerships", href: "mailto:partnerships@achievex.com" },
  { label: "+1 (415) 555-0188", reveal: "Mon-Fri, 9-6 PST", href: "tel:+14155550188" },
];

function FooterTextLink({ link }: { link: FooterLink }) {
  const className =
    "footer-link group relative inline-flex overflow-hidden pb-1 text-sm text-text-dim transition-colors duration-300 hover:text-text";

  if (link.external) {
    return (
      <a href={link.href} target="_blank" rel="noreferrer" className={className}>
        <span className="footer-link-primary">{link.label}</span>
        <span className="footer-link-secondary">{link.reveal}</span>
      </a>
    );
  }

  return (
    <Link href={link.href} className={className}>
      <span className="footer-link-primary">{link.label}</span>
      <span className="footer-link-secondary">{link.reveal}</span>
    </Link>
  );
}

export function HomeFooter() {
  const footerRef = useRef<HTMLElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const footer = footerRef.current;
    const glow = glowRef.current;

    if (!footer || !glow) {
      return;
    }

    const revealTargets = footer.querySelectorAll("[data-reveal]");

    const enterTween = gsap.fromTo(
      revealTargets,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.95,
        stagger: 0.08,
        ease: "power3.out",
      },
    );

    const toGlowX = gsap.quickTo(glow, "x", { duration: 0.5, ease: "power3.out" });
    const toGlowY = gsap.quickTo(glow, "y", { duration: 0.5, ease: "power3.out" });

    const parallaxNodes = Array.from(footer.querySelectorAll<HTMLElement>("[data-parallax]"));

    const handleMouseMove = (event: MouseEvent) => {
      const rect = footer.getBoundingClientRect();
      const localX = event.clientX - rect.left;
      const localY = event.clientY - rect.top;
      const normX = (localX / rect.width - 0.5) * 2;
      const normY = (localY / rect.height - 0.5) * 2;

      toGlowX(localX - glow.offsetWidth / 2);
      toGlowY(localY - glow.offsetHeight / 2);

      parallaxNodes.forEach((node) => {
        const depth = Number(node.dataset.parallax || 12);
        gsap.to(node, {
          x: normX * depth,
          y: normY * depth,
          duration: 0.7,
          ease: "power2.out",
          overwrite: "auto",
        });
      });
    };

    const handleMouseLeave = () => {
      gsap.to(glow, { opacity: 0.35, duration: 0.35, ease: "power2.out" });
      parallaxNodes.forEach((node) => {
        gsap.to(node, { x: 0, y: 0, duration: 0.8, ease: "power3.out" });
      });
    };

    const handleMouseEnter = () => {
      gsap.to(glow, { opacity: 0.7, duration: 0.35, ease: "power2.out" });
    };

    footer.addEventListener("mousemove", handleMouseMove);
    footer.addEventListener("mouseleave", handleMouseLeave);
    footer.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      enterTween.kill();
      footer.removeEventListener("mousemove", handleMouseMove);
      footer.removeEventListener("mouseleave", handleMouseLeave);
      footer.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, []);

  return (
    <footer
      ref={footerRef}
      className="relative mt-20 overflow-hidden border-t border-border/70 bg-[#070d1d] px-4 py-14 md:px-6 md:py-16"
      aria-label="Site footer"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(99,102,241,0.2),transparent_45%),radial-gradient(circle_at_80%_85%,rgba(34,197,94,0.18),transparent_42%)]" />
        <div
          ref={glowRef}
          className="absolute h-60 w-60 rounded-full bg-primary/40 opacity-35 blur-3xl"
          style={{ transform: "translate3d(10%, 30%, 0)" }}
          data-parallax="18"
        />
        <div
          className="absolute -right-16 bottom-8 h-40 w-40 rounded-full border border-primary/40 bg-primary/10 blur-2xl"
          data-parallax="10"
        />
      </div>

      <div className="relative mx-auto w-full max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="space-y-5" data-reveal>
            <p className="font-display text-xs uppercase tracking-[0.24em] text-primary/90">AchieveX</p>
            <h2 className="max-w-md text-2xl font-semibold leading-tight text-text md:text-3xl" data-parallax="8">
              Ambition deserves a beautiful operating system.
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-text-dim">
              Crafted for builders, creators, and teams who turn bold goals into measurable momentum.
            </p>
            <div className="inline-flex rounded-full border border-border/80 bg-surface/30 px-4 py-2 text-xs uppercase tracking-[0.16em] text-text/80 backdrop-blur">
              Dream | Build | Prove
            </div>
          </div>

          <div className="space-y-4" data-reveal>
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-text">Company/About</h3>
            <div className="flex flex-col gap-3">
              <FooterTextLink link={{ label: "Our Mission", reveal: "Why We Exist", href: "/#mission" }} />
              <FooterTextLink link={{ label: "About AchieveX", reveal: "The Story", href: "/about" }} />
              <FooterTextLink link={{ label: "Careers", reveal: "Join the Team", href: "/register" }} />
            </div>
          </div>

          <div className="space-y-4" data-reveal>
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-text">Quick Links</h3>
            <div className="flex flex-col gap-3">
              {quickLinks.map((link) => (
                <FooterTextLink key={link.label} link={link} />
              ))}
            </div>
          </div>

          <div className="space-y-4" data-reveal>
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-text">Social + Contact</h3>
            <div className="flex flex-col gap-3">
              {socialLinks.map((link) => (
                <FooterTextLink key={link.label} link={link} />
              ))}
              <div className="my-1 h-px w-full bg-gradient-to-r from-border via-primary/50 to-transparent" />
              {contactLinks.map((link) => (
                <FooterTextLink key={link.label} link={link} />
              ))}
            </div>
          </div>
        </div>

        <div
          className="relative mt-14 flex flex-col gap-3 border-t border-border/70 pt-6 text-xs text-text-dim sm:flex-row sm:items-center sm:justify-between"
          data-reveal
        >
          <p>{`Copyright ${new Date().getFullYear()} AchieveX. All rights reserved.`}</p>
          <div className="flex items-center gap-5">
            <FooterTextLink link={{ label: "Privacy", reveal: "Your Data", href: "/register" }} />
            <FooterTextLink link={{ label: "Terms", reveal: "Platform Rules", href: "/register" }} />
          </div>
        </div>
      </div>

      <style jsx>{`
        .footer-link {
          width: fit-content;
          letter-spacing: 0.01em;
        }

        .footer-link::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: 0;
          width: 100%;
          height: 1px;
          transform: scaleX(0.15);
          transform-origin: left;
          background: linear-gradient(90deg, rgba(99, 102, 241, 1), rgba(34, 197, 94, 0.9));
          transition: transform 0.45s cubic-bezier(0.2, 0.65, 0.2, 1);
        }

        .footer-link:hover::after {
          transform: scaleX(1);
        }

        .footer-link-primary,
        .footer-link-secondary {
          display: inline-block;
          transition:
            transform 0.55s cubic-bezier(0.2, 0.65, 0.2, 1),
            opacity 0.45s ease;
        }

        .footer-link-secondary {
          position: absolute;
          top: 100%;
          left: 0;
          opacity: 0.4;
          color: #e2e8f0;
        }

        .footer-link:hover .footer-link-primary {
          transform: translateY(-115%);
          opacity: 0.2;
        }

        .footer-link:hover .footer-link-secondary {
          transform: translateY(-104%);
          opacity: 0.95;
        }
      `}</style>
    </footer>
  );
}
