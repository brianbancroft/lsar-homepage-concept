"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/about", label: "About" },
  { href: "/outreach", label: "Outreach" },
  { href: "/join", label: "Join" },
  { href: "/donate", label: "Donate" },
] as const;

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const renderNavInner = (tabIndex: number) => (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="flex h-16 items-center justify-between">
        <Link
          href="/"
          tabIndex={tabIndex}
          className="text-xl font-bold text-zinc-900 transition-colors hover:text-zinc-700"
        >
          LSAR
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              tabIndex={tabIndex}
              className="text-zinc-700 transition-colors hover:text-zinc-900"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center md:hidden">
          <button
            type="button"
            tabIndex={tabIndex}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-zinc-700 transition-colors hover:text-zinc-900"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <nav className="fixed left-0 right-0 top-0 z-50">
        <div
          aria-hidden={scrolled}
          className={cn(
            "transition-opacity duration-200",
            scrolled ? "pointer-events-none opacity-0" : "opacity-100",
          )}
        >
          {renderNavInner(scrolled ? -1 : 0)}
        </div>

        <div
          aria-hidden={!scrolled}
          className={cn(
            "absolute inset-0 overflow-hidden transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform",
            scrolled
              ? "translate-y-0 opacity-100"
              : "pointer-events-none -translate-y-full opacity-0",
          )}
        >
          <div className="absolute inset-0 border-b border-zinc-200 bg-white/92 shadow-sm backdrop-blur-md" />
          <div className="relative">{renderNavInner(scrolled ? 0 : -1)}</div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-white md:hidden">
          <div className="flex flex-col items-center justify-center h-full gap-8 text-center">
            <Link
              href="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="text-2xl text-zinc-700 transition-colors hover:text-zinc-900"
            >
              About
            </Link>
            <Link
              href="/outreach"
              onClick={() => setMobileMenuOpen(false)}
              className="text-2xl text-zinc-700 transition-colors hover:text-zinc-900"
            >
              Outreach
            </Link>
            <Link
              href="/join"
              onClick={() => setMobileMenuOpen(false)}
              className="text-2xl text-zinc-700 transition-colors hover:text-zinc-900"
            >
              Join
            </Link>
            <Link
              href="/donate"
              onClick={() => setMobileMenuOpen(false)}
              className="text-2xl text-zinc-700 transition-colors hover:text-zinc-900"
            >
              Donate
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
