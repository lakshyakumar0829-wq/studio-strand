"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { projects } from "@/data/projects";
import { studioContact } from "@/data/studio";
import { useSmoothScroll } from "./SmoothScrollProvider";
import { MagneticButton } from "./MagneticButton";

const navItems = [
  { label: "Philosophy", href: "/#philosophy", index: "01" },
  { label: "Selected Works", href: "/#projects", index: "02" },
  { label: "Disciplines", href: "/#services", index: "03" },
  { label: "Process", href: "/#process", index: "04" },
  { label: "Materiality", href: "/#materials", index: "05" },
  { label: "Inquire", href: "/#contact", index: "06" },
];

export function StickyNavbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { scrollTo } = useSmoothScroll();
  const prefersReducedMotion = useReducedMotion();

  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredPreview, setHoveredPreview] = useState(projects[0]);

  const lastScrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 40);

      if (menuOpen) {
        setHidden(false);
        return;
      }

      if (currentY > 120 && currentY > lastScrollY.current + 6) {
        setHidden(true);
      } else if (currentY < lastScrollY.current - 6 || currentY <= 120) {
        setHidden(false);
      }

      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [menuOpen]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const hashIndex = href.indexOf("#");
    const targetHash = hashIndex !== -1 ? href.slice(hashIndex) : "";

    if (pathname === "/" && targetHash) {
      setTimeout(() => scrollTo(targetHash), 120);
    } else {
      router.push(href);
    }
  };

  return (
    <>
      <motion.header
        initial={false}
        animate={{ y: hidden ? "-100%" : "0%" }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.42, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-[70] transition-colors duration-500 ${
          scrolled
            ? "border-b border-[#F5F1EA]/12 bg-[#1A1A1A]/85 backdrop-blur-md"
            : "bg-gradient-to-b from-[#1A1A1A]/55 to-transparent"
        }`}
      >
        <div className="studio-container flex h-20 items-center justify-between text-[#F5F1EA]">
          <Link
            href="/"
            className="group flex items-center gap-3"
            data-cursor="pointer"
          >
            <span className="h-2 w-2 rounded-full bg-[#B08D57] transition-transform duration-300 group-hover:scale-125" />
            <span className="font-serif text-xl tracking-[0.04em] md:text-2xl">
              Studio Strand
            </span>
          </Link>

          <nav aria-label="Primary Navigation" className="hidden items-center gap-8 lg:flex">
            {navItems.slice(0, 5).map((item) => (
              <button
                key={item.href}
                type="button"
                onClick={() => handleNavClick(item.href)}
                className="group relative py-1 font-sans text-[11px] uppercase tracking-[0.2em] text-[#F5F1EA]/85 transition-colors hover:text-[#F5F1EA]"
                data-cursor="pointer"
              >
                <span>{item.label}</span>
                <span className="absolute bottom-0 left-0 h-[1px] w-0 bg-[#B08D57] transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <MagneticButton
              onClick={() => handleNavClick("/#contact")}
              className="hidden items-center gap-2 rounded-full border border-[#F5F1EA]/25 px-5 py-2 font-sans text-[11px] uppercase tracking-[0.2em] text-[#F5F1EA] transition-colors hover:border-[#B08D57] hover:bg-[#B08D57] hover:text-[#1A1A1A] sm:inline-flex"
            >
              <span>Consult</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </MagneticButton>

            <MagneticButton
              onClick={() => setMenuOpen(true)}
              ariaLabel="Open full navigation menu"
              className="flex items-center gap-3 rounded-full border border-[#F5F1EA]/25 bg-[#1A1A1A]/40 px-4 py-2 font-sans text-[11px] uppercase tracking-[0.22em] text-[#F5F1EA] transition-colors hover:border-[#B08D57]"
            >
              <span>Menu</span>
              <span className="flex flex-col gap-1">
                <span className="block h-[1px] w-4 bg-[#F5F1EA]" />
                <span className="block h-[1px] w-3 self-end bg-[#B08D57]" />
              </span>
            </MagneticButton>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="fullscreen-menu"
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{
              clipPath: "inset(0% 0% 0% 0%)",
              transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] },
            }}
            exit={{
              clipPath: "inset(0% 0% 100% 0%)",
              transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
            }}
            className="fixed inset-0 z-[80] flex flex-col justify-between overflow-y-auto bg-[#1A1A1A] px-6 py-8 text-[#F5F1EA] md:px-14 md:py-10"
            role="dialog"
            aria-modal="true"
            aria-label="Full-screen Navigation Menu"
          >
            <div className="studio-container flex items-center justify-between border-b border-[#F5F1EA]/12 pb-6">
              <span className="font-serif text-2xl tracking-[0.04em]">Studio Strand</span>
              <MagneticButton
                onClick={() => setMenuOpen(false)}
                ariaLabel="Close menu"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#F5F1EA]/25 text-[#F5F1EA] transition-colors hover:border-[#B08D57] hover:text-[#B08D57]"
              >
                <X className="h-4 w-4" />
              </MagneticButton>
            </div>

            <div className="studio-container my-auto grid grid-cols-1 gap-12 py-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="mb-6 font-sans text-[11px] uppercase tracking-[0.24em] text-[#B08D57]">
                  Directory
                </p>
                <ul className="space-y-3 md:space-y-4">
                  {navItems.map((item, idx) => (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: 0.2 + idx * 0.05,
                        duration: 0.55,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => handleNavClick(item.href)}
                        onMouseEnter={() =>
                          setHoveredPreview(projects[idx % projects.length])
                        }
                        className="group flex w-full items-baseline gap-5 text-left"
                        data-cursor="pointer"
                      >
                        <span className="font-sans text-xs tracking-[0.2em] text-[#B08D57]">
                          {item.index}
                        </span>
                        <span className="font-serif text-4xl font-light tracking-[-0.02em] text-[#F5F1EA] transition-all duration-300 group-hover:translate-x-3 group-hover:italic group-hover:text-[#B08D57] sm:text-5xl md:text-6xl">
                          {item.label}
                        </span>
                      </button>
                    </motion.li>
                  ))}
                </ul>
              </div>

              <div className="hidden lg:col-span-5 lg:block">
                <div className="mb-4 flex items-center justify-between font-sans text-[11px] uppercase tracking-[0.2em] text-[#A79F93]">
                  <span>Featured Dossier</span>
                  <span>{hoveredPreview.location}</span>
                </div>
                <Link
                  href={`/projects/${hoveredPreview.slug}`}
                  onClick={() => setMenuOpen(false)}
                  data-cursor="view"
                  className="group relative block aspect-[4/5] overflow-hidden bg-[#22201E]"
                >
                  <Image
                    src={hoveredPreview.heroImage.url}
                    alt={hoveredPreview.heroImage.alt}
                    fill
                    sizes="40vw"
                    className="warm-grade object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/80 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-[#B08D57]">
                      {hoveredPreview.category} — {hoveredPreview.year}
                    </span>
                    <h3 className="mt-1 font-serif text-3xl text-[#F5F1EA]">
                      {hoveredPreview.title}
                    </h3>
                  </div>
                </Link>
              </div>
            </div>

            <div className="studio-container flex flex-col justify-between gap-4 border-t border-[#F5F1EA]/12 pt-6 font-sans text-xs text-[#A79F93] sm:flex-row sm:items-center">
              <div>
                <p className="text-[#F5F1EA]">{studioContact.address}</p>
                <p className="mt-1">{studioContact.email} · {studioContact.phone}</p>
              </div>
              <div className="flex flex-wrap gap-6 uppercase tracking-[0.18em]">
                {studioContact.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-[#B08D57]"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
