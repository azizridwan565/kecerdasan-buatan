"use client";

import { useEffect, useRef, useState } from "react";
import LogoMark from "@/components/parts/LogoMark";
import { company, contactNav, primaryNav, telHref } from "@/data/company";
import { cn } from "@/lib/cn";
import { useScrolledPast } from "@/lib/hooks";
import { container } from "@/lib/ui";

const MENU_ID = "menu-seluler";
const DESKTOP_QUERY = "(min-width: 768px)";
const mobileNav = [...primaryNav, contactNav];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const scrolled = useScrolledPast(8);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const close = () => setOpen(false);

  // Tandai tautan sesuai section yang sedang melintasi garis baca (40% dari atas layar).
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }
      },
      { rootMargin: "-40% 0px -60% 0px" },
    );
    document.querySelectorAll("main section[id]").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Menu layar penuh: kunci gulir halaman, nonaktifkan konten di belakang, tutup dengan Escape.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    const previousPaddingRight = root.style.paddingRight;
    const scrollbarWidth = window.innerWidth - root.clientWidth;
    const background = Array.from(document.querySelectorAll("[data-site-content]"));

    root.style.overflow = "hidden";
    // Ganti ruang scrollbar yang hilang supaya isi navbar tidak bergeser.
    if (scrollbarWidth > 0) root.style.paddingRight = `${scrollbarWidth}px`;
    background.forEach((node) => node.setAttribute("inert", ""));

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      root.style.overflow = previousOverflow;
      root.style.paddingRight = previousPaddingRight;
      background.forEach((node) => node.removeAttribute("inert"));
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  // Tutup menu bila layar melebar ke tata letak desktop.
  useEffect(() => {
    const desktop = window.matchMedia(DESKTOP_QUERY);
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <a
        href="#konten"
        className="fixed left-4 top-3 z-[60] -translate-y-24 rounded-full bg-mist px-4 py-2 text-sm font-semibold text-ink transition-transform duration-200 focus-visible:translate-y-0"
      >
        Lewati ke konten utama
      </a>

      <header
        className={cn(
          "sticky top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300",
          open
            ? "border-line bg-ink"
            : scrolled
              ? "border-lilac/10 bg-ink/95 shadow-[0_16px_40px_-24px_rgb(0_0_0/0.95)] backdrop-blur-xl backdrop-saturate-150 supports-[backdrop-filter:blur(0)]:bg-ink/75"
              : "border-line/70 bg-ink/0",
        )}
      >
        <div className={cn(container, "flex h-[72px] items-center justify-between gap-6")}>
          <a href="#beranda" onClick={close} className="flex min-w-0 items-center gap-3 rounded-md">
            <LogoMark />
            <span className="min-w-0">
              <span className="block truncate font-serif text-[15px] font-semibold leading-tight text-mist">
                {company.name}
              </span>
              <span className="mt-0.5 block text-[10.5px] leading-tight tracking-[0.04em] text-lilac/85">
                {company.listing}
                <span className="hidden sm:inline"> · {company.region}</span>
              </span>
            </span>
          </a>

          <nav aria-label="Navigasi utama" className="hidden items-center gap-6 md:flex lg:gap-8">
            <ul className="flex items-center gap-6 lg:gap-8">
              {primaryNav.map((link) => {
                const current = activeId === link.href.slice(1);
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      aria-current={current ? "location" : undefined}
                      className={cn(
                        "relative block py-2 text-[13px] font-semibold transition-colors duration-200 after:absolute after:inset-x-0 after:bottom-0.5 after:h-px after:origin-left after:bg-accent-bright after:transition-transform after:duration-300 after:ease-soft hover:text-mist",
                        current ? "text-mist after:scale-x-100" : "text-lilac after:scale-x-0 hover:after:scale-x-100",
                      )}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
            <a
              href={contactNav.href}
              aria-current={activeId === contactNav.href.slice(1) ? "location" : undefined}
              className={cn(
                "inline-flex h-9 items-center rounded-full border px-4 text-[13px] font-semibold text-mist transition-colors duration-200 hover:border-lilac hover:bg-lilac/5",
                activeId === contactNav.href.slice(1) ? "border-lilac bg-lilac/5" : "border-line-strong",
              )}
            >
              {contactNav.label}
            </a>
          </nav>

          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls={MENU_ID}
            onClick={() => setOpen((value) => !value)}
            className="grid size-11 shrink-0 place-items-center rounded-lg border border-line text-mist transition-colors duration-200 hover:border-line-strong md:hidden"
          >
            <span className="sr-only">{open ? "Tutup menu" : "Buka menu"}</span>
            <span aria-hidden="true" className="relative block h-3.5 w-5">
              <span
                className={cn(
                  "absolute left-0 block h-[1.5px] w-5 rounded-full bg-current transition-all duration-300 ease-soft",
                  open ? "top-[6px] rotate-45" : "top-0",
                )}
              />
              <span
                className={cn(
                  "absolute left-0 top-[6px] block h-[1.5px] w-5 rounded-full bg-current transition-opacity duration-200",
                  open ? "opacity-0" : "opacity-100",
                )}
              />
              <span
                className={cn(
                  "absolute left-0 block h-[1.5px] w-5 rounded-full bg-current transition-all duration-300 ease-soft",
                  open ? "top-[6px] -rotate-45" : "top-[12px]",
                )}
              />
            </span>
          </button>
        </div>
      </header>

      {/*
        Menu seluler sengaja ditaruh di luar <header>: backdrop-filter pada header
        akan menjadikannya acuan posisi fixed, sehingga menu tidak bisa memenuhi layar.
      */}
      <div
        id={MENU_ID}
        inert={!open}
        className={cn(
          "fixed inset-0 z-40 flex flex-col overflow-y-auto overscroll-contain bg-ink px-5 pb-8 pt-[72px] transition-[opacity,visibility] duration-300 md:hidden",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <nav aria-label="Menu seluler" className="mt-3 flex-1">
          <ul>
            {mobileNav.map((link, index) => {
              const current = activeId === link.href.slice(1);
              return (
                <li
                  key={link.href}
                  style={{ transitionDelay: open ? `${90 + index * 45}ms` : "0ms" }}
                  className={cn(
                    "border-b border-line transition-[opacity,transform] duration-500 ease-soft",
                    open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0",
                  )}
                >
                  <a
                    href={link.href}
                    onClick={close}
                    aria-current={current ? "location" : undefined}
                    className="flex items-baseline gap-5 py-5"
                  >
                    <span className="w-6 text-[11px] font-semibold tracking-[0.14em] text-lilac/75 tabular-nums">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={cn(
                        "font-serif text-[28px] font-semibold leading-none",
                        current ? "text-lilac" : "text-mist",
                      )}
                    >
                      {link.label}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mt-8 text-[13px] text-lilac">
          <p className="eyebrow">{company.office.label}</p>
          <p className="mt-2">
            <a href={telHref(company.office.phone)} className="inline-block py-1.5 font-semibold text-mist">
              {company.office.phone}
            </a>
          </p>
          <p>
            <a href={`mailto:${company.office.email}`} className="inline-block py-1.5 font-semibold text-mist [overflow-wrap:anywhere]">
              {company.office.email}
            </a>
          </p>
        </div>
      </div>
    </>
  );
}
