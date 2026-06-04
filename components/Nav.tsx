"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 60) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Check initial state

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: "Platform", href: "/platform" },
    { name: "Pricing", href: "/pricing" },
    { name: "Case Studies", href: "/case-studies" },
    { name: "Resources", href: "#" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ease-in-out ${
          scrolled
            ? "bg-[rgba(8,8,8,0.92)] backdrop-blur-md border-b border-border-subtle"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="max-w-screen-xl mx-auto px-5 lg:px-8 h-20 flex items-center justify-between">
          {/* Logo */}
          <div className="flex flex-col">
            <Link
              href="/"
              className="text-white font-sans text-[14px] tracking-[0.1em] hover:opacity-80 transition-opacity"
            >
              FORECOURT
            </Link>
            <span className="text-tertiary font-sans font-light text-[10px] mt-0.5">
              by Avorria
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="font-sans font-light text-[13px] text-secondary hover:text-primary transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="hidden lg:flex items-center">
            <Link
              href="/contact"
              className="border border-border-default bg-transparent text-white font-sans text-[11px] tracking-[0.14em] uppercase px-5 py-2.5 hover:border-accent hover:text-accent transition-colors"
            >
              Book a Demo
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden flex flex-col justify-center items-center w-8 h-8 space-y-1.5 z-50 focus:outline-none"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation"
          >
            <div
              className={`w-6 h-px bg-white transition-transform duration-300 ${
                mobileMenuOpen ? "rotate-45 translate-y-[3.5px]" : ""
              }`}
            ></div>
            <div
              className={`w-6 h-px bg-white transition-transform duration-300 ${
                mobileMenuOpen ? "-rotate-45 -translate-y-[3.5px]" : ""
              }`}
            ></div>
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-root z-40 transition-opacity duration-300 flex flex-col justify-center px-8 ${
          mobileMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <nav className="flex flex-col gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="font-display italic font-light text-[42px] text-primary"
            >
              {link.name}
            </Link>
          ))}
          <div className="mt-8">
            <Link
              href="/contact"
              className="inline-block border border-border-default bg-transparent text-white font-sans text-[11px] tracking-[0.14em] uppercase px-6 py-3 hover:border-accent hover:text-accent transition-colors"
            >
              Book a Demo
            </Link>
          </div>
        </nav>
      </div>
    </>
  );
}
