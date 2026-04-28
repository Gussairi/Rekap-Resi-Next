"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FaArrowRight, FaBars, FaTimes } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Image from "next/image";

const navLinks = [
  { href: "/", label: "Beranda" },
  { href: "/service", label: "Layanan" },
  { href: "/about", label: "Tentang" },
  { href: "/contact", label: "Kontak" },
  { href: "/blog", label: "Blog" },
];

function isActivePath(pathname, href) {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function SiteHeader() {
  const pathname = usePathname();
  const headerRef = useRef(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const headerElement = headerRef.current;

    if (!headerElement) {
      return;
    }

    const updateHeaderHeight = () => {
      const headerHeight = Math.ceil(headerElement.getBoundingClientRect().height);
      document.documentElement.style.setProperty(
        "--site-header-height",
        `${headerHeight}px`
      );
    };

    updateHeaderHeight();

    let resizeObserver;

    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(updateHeaderHeight);
      resizeObserver.observe(headerElement);
    }

    window.addEventListener("resize", updateHeaderHeight, { passive: true });

    return () => {
      window.removeEventListener("resize", updateHeaderHeight);
      resizeObserver?.disconnect();
    };
  }, []);

  const headerElevated = isScrolled || isMenuOpen;

  return (
    <header
      ref={headerRef}
      className={cn(
        "site-nav-enter sticky inset-x-0 top-0 z-50 border-b border-white/10 bg-slate-950/95 backdrop-blur-xl transition-all duration-500",
        headerElevated &&
          "shadow-[0_20px_50px_-35px_rgba(2,6,23,0.95)]"
      )}
    >
      <nav
        className="mx-auto flex h-full w-full max-w-7xl items-center justify-between p-5 sm:p-4"
        aria-label="Primary"
      >
        <Link href="/" className="group flex shrink-0 items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-linear-to-br from-sky-500 to-blue-700 shadow-lg shadow-blue-900/30">
            <Image src="/icon.svg" alt="Rekap Resi Logo" width={48} height={48} className="h-5 w-5" />
          </span>
          <span
            className={cn(
              "text-base font-bold tracking-tight transition-colors duration-300",
              headerElevated ? "text-white" : "text-slate-100"
            )}
          >
            Rekap Resi
          </span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const active = isActivePath(pathname, link.href);

            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    "rounded-lg px-4 py-2 text-sm font-medium transition-all duration-300",
                    active
                      ? "bg-white/15 text-white"
                      : "text-slate-300 hover:bg-white/10 hover:text-white"
                  )}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <Button
            asChild
            variant="ghost"
            size="sm"
            className="rounded-xl px-4 text-slate-300 hover:bg-white/10 hover:text-white"
          >
            <Link href="/contact">Hubungi Kami</Link>
          </Button>

          <Button
            asChild
            size="sm"
            className="h-max rounded-xl bg-linear-to-br from-sky-500 to-blue-700 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-900/30 transition-transform duration-300 hover:-translate-y-0.5 hover:bg-linear-to-br hover:from-sky-400 hover:to-blue-600"
          >
            <Link href="/service" className="inline-flex items-center gap-2">
              Jadwalkan Konsultasi
              <FaArrowRight aria-hidden="true" className="text-xs" />
            </Link>
          </Button>
        </div>

        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          className="rounded-lg text-slate-300 hover:bg-white/10 hover:text-white lg:hidden"
          aria-label="Toggle menu"
          aria-controls="mobile-menu"
          aria-expanded={isMenuOpen}
        >
          <span className="sr-only">Toggle menu</span>
          {isMenuOpen ? (
            <FaTimes aria-hidden="true" className="text-base" />
          ) : (
            <FaBars aria-hidden="true" className="text-base" />
          )}
        </Button>
      </nav>

      <div
        id="mobile-menu"
        className={cn(
          "mobile-menu-panel lg:hidden",
          isMenuOpen ? "mobile-menu-panel-open" : "mobile-menu-panel-closed"
        )}
      >
        <div
          className={cn("px-5 pb-4 pt-3 sm:px-8", isMenuOpen && "mobile-menu-enter")}
        >
          {navLinks.map((link) => {
            const active = isActivePath(pathname, link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className={cn(
                  "mt-1 block rounded-xl px-4 py-3 text-sm font-medium transition-colors",
                  active
                    ? "bg-white/15 text-white"
                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                )}
              >
                {link.label}
              </Link>
            );
          })}

          <div className="mt-3 grid gap-2">
            <Button
              asChild
              variant="outline"
              size="sm"
              className="h-auto rounded-xl border-white/15 bg-transparent px-4 py-3 text-sm font-medium text-slate-300 hover:bg-white/10 hover:text-white"
            >
              <Link href="/contact" onClick={() => setIsMenuOpen(false)}>
                Hubungi Kami
              </Link>
            </Button>

            <Button
              asChild
              size="sm"
              className="h-auto rounded-xl bg-linear-to-br from-sky-500 to-blue-700 px-4 py-3 text-sm font-semibold text-white hover:bg-linear-to-br hover:from-sky-500 hover:to-blue-700"
            >
              <Link
                href="/service"
                onClick={() => setIsMenuOpen(false)}
                className="inline-flex items-center justify-center gap-2"
              >
                Jadwalkan Konsultasi
                <FaArrowRight aria-hidden="true" className="text-xs" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
