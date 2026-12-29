"use client";

import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Mail, MessageCircle } from "lucide-react";
import { ADDRESS, MAP_LINK, WHATSAPP_NUMBER } from "@/lib/contact";
import Link from "next/link";
import Image from "next/image";

const navLinks = [
  { href: "/#about", label: "About" },
  { href: "/#services", label: "Services" },
  { href: "/#corridors", label: "Corridors" },
  { href: "/#industries", label: "Industries" },
  { href: "/blog", label: "Insights" },
  { href: "/#contact", label: "Contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isInsights = usePathname().startsWith("/blog");
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setIsMobileMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    // The menu is hidden from lg up, so close it rather than leave the page locked.
    const desktop = window.matchMedia("(min-width: 1024px)");
    const handleWidth = () => desktop.matches && setIsMobileMenuOpen(false);

    window.addEventListener("keydown", handleKey);
    desktop.addEventListener("change", handleWidth);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKey);
      desktop.removeEventListener("change", handleWidth);
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Top bar */}
      <div className="hidden lg:block on-accent fixed top-0 left-0 right-0 z-50 bg-[#245F8F] text-[13px] text-white">
        <div className="max-w-7xl mx-auto px-6 h-8 flex items-center justify-between">
          <div className="flex items-center gap-6 whitespace-nowrap text-white">
            <a
              href="tel:+263242313707"
              className="flex items-center gap-2 hover:underline"
            >
              <Phone className="w-3 h-3" />
              <span>+263 24 231 3707</span>
            </a>
            <a
              href="mailto:info@agilentzw.com"
              className="flex items-center gap-2 hover:underline"
            >
              <Mail className="w-3 h-3" />
              <span>info@agilentzw.com</span>
            </a>
            <a
              href="tel:+263784779835"
              className="flex items-center gap-2 hover:underline"
            >
              <Phone className="w-3 h-3" />
              <span>+263 78 477 9835</span>
            </a>
          </div>
          <div className="flex items-center gap-4 whitespace-nowrap text-white">
            <a
              href={MAP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              {ADDRESS}
            </a>
            <span className="hidden xl:block w-px h-3 bg-white/30" />
            <span className="hidden xl:inline">The Corridor Managers</span>
          </div>
        </div>
      </div>

      {/* Main navbar */}
      <header
        className={`on-accent fixed left-0 right-0 top-0 z-40 transition-colors duration-300 lg:top-8 ${
          isScrolled ? "border-b border-white/20 bg-[#2B78B8]/95 backdrop-blur-xl" : "bg-[#2B78B8]"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo: the artwork starts 42 units into its viewBox, pulled back to the content edge */}
          <Link href="/" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-3">
            <Image
              src="/agilient-freight-logo.svg"
              alt="Agilent Freight"
              className="-ml-[9px] h-11 w-auto"
              width={220}
              height={54}
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                aria-current={link.href === "/blog" && isInsights ? "page" : undefined}
                className="relative py-2 text-[15px] font-medium text-white after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-white after:transition-transform after:duration-200 hover:after:scale-x-100 focus-visible:after:scale-x-100 aria-[current=page]:after:scale-x-100 motion-reduce:after:transition-none"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden lg:flex items-center">
            <Link href="/#contact" className="btn btn-light min-h-10">
              Get a quote
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="-mr-2.5 flex h-11 w-11 items-center justify-center text-white lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 on-accent z-30 flex flex-col overflow-y-auto bg-[#2B78B8] px-6 pb-24 pt-[88px] lg:hidden"
          >
            <nav className="flex flex-col">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={link.href === "/blog" && isInsights ? "page" : undefined}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="border-b border-white/20 py-3 font-heading text-[28px] font-semibold text-white underline-offset-4 hover:underline aria-[current=page]:underline"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <Link href="/#contact" onClick={() => setIsMobileMenuOpen(false)} className="btn btn-light mt-8 w-full shrink-0">
              Get a quote
            </Link>
            <div className="mt-auto flex flex-col items-start gap-2 pt-8 text-[15px] text-white">
              <a href="tel:+263242313707" className="py-1 hover:underline">+263 24 231 3707</a>
              <a href={MAP_LINK} target="_blank" rel="noopener noreferrer" className="py-1 hover:underline">
                {ADDRESS}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Agilent Freight on WhatsApp"
        className="fixed bottom-4 right-4 z-50 flex h-12 w-12 sm:bottom-6 sm:right-6 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 transition-transform hover:scale-105"
      >
        <MessageCircle className="h-6 w-6 sm:h-7 sm:w-7" />
      </a>
    </>
  );
}
