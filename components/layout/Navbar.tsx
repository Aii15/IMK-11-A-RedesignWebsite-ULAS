"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { navLinks } from "@/lib/data/dummy";

const alurPengaduan = [
  { label: "Dasar Hukum ULAS", href: "/dasar-hukum" },
  { label: "Laporan ULAS", href: "/laporan" },
  { label: "SOP Pengaduan ULAS", href: "/sop" },
];

function AlurPengaduanMenu({
  active,
  isActive,
}: {
  active: boolean;
  isActive: (href: string) => boolean;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Menu hanya terbuka lewat klik. Tutup saat klik di luar menu atau tekan Escape.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative -mx-3">
      {/* cursor-pointer: Tailwind v4 tidak lagi memberi kursor jari pada <button> */}
      <button
        type="button"
        aria-expanded={open}
        aria-controls="menu-alur-pengaduan"
        onClick={() => setOpen((v) => !v)}
        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-2 transition-colors ${
          open ? "bg-brand-ink/5" : ""
        } ${active || open ? "text-brand-red" : "hover:text-brand-red"}`}
      >
        Alur Pengaduan
        <svg
          width="14"
          height="14"
          viewBox="0 0 14 14"
          fill="none"
          aria-hidden="true"
          className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        >
          <path d="M2.5 5 7 9.5 11.5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <div id="menu-alur-pengaduan" className="absolute left-0 top-full z-50 pt-1.5">
          <ul className="min-w-[200px] rounded-xl border border-brand-line bg-white p-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.10)]">
            {alurPengaduan.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`block rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-brand-cream hover:text-brand-red ${
                    isActive(item.href) ? "text-brand-red" : "text-brand-ink"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  // Link aktif: "Home" hanya untuk "/", yang lain cocok dengan path-nya atau turunannya.
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  const alurActive = alurPengaduan.some((item) => isActive(item.href));

  return (
    <header className="sticky top-0 z-50">
      {/* Top utility bar */}
      <div className="bg-brand-ink text-white text-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6 lg:px-8">
          <span className="opacity-90">Pemerintah Kota Surakarta</span>
          <span className="opacity-90">
            Butuh bantuan langsung?{" "}
            <Link href="/helpdesk" className="font-semibold text-brand-red hover:underline">
              Helpdesk ULAS &rarr;
            </Link>
          </span>
        </div>
      </div>

      {/* Main nav */}
      <div className="border-b border-brand-line bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-5 sm:px-6 lg:px-8">
          <Link href="/" className="flex shrink-0 items-center">
            {/* Placeholder mark — swap /public/images/logo-icon.svg for the
                real icon asset (same filename) when you have one. Plain
                <img>, not next/image, so SVGs render with no extra config. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/logo-icon.svg" alt="ULAS" className="h-10 w-10" />
          </Link>

          <nav className="hidden items-center gap-6 text-base font-medium text-brand-ink/80 lg:flex">
            {navLinks.map((link) =>
              link.label === "Alur Pengaduan" ? (
                <AlurPengaduanMenu key={link.href} active={alurActive} isActive={isActive} />
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={`transition-colors hover:text-brand-red ${
                    isActive(link.href) ? "text-brand-red" : ""
                  }`}
                >
                  {link.label}
                </Link>
              ),
            )}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Link
              href="/daftar"
              className="rounded-full border border-brand-ink/15 px-5 py-2 text-sm font-semibold text-brand-ink transition-all hover:border-brand-ink/40"
            >
              Daftar
            </Link>
            <Link
              href="/masuk"
              className="rounded-full bg-brand-red px-5 py-2 text-sm font-semibold text-white shadow-soft transition-all hover:bg-brand-red-dark active:scale-[0.97]"
            >
              Masuk
            </Link>
          </div>

          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-brand-line lg:hidden"
            aria-label="Buka menu"
          >
            <span className="relative block h-3 w-5">
              <span
                className={`absolute left-0 top-0 h-0.5 w-5 bg-brand-ink transition-all duration-300 ${
                  mobileOpen ? "top-1.5 rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-2.5 h-0.5 w-5 bg-brand-ink transition-all duration-300 ${
                  mobileOpen ? "top-1.5 -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>

        {/* Mobile menu */}
        <div
          className={`overflow-hidden transition-all duration-300 ease-in-out lg:hidden ${
            mobileOpen ? "max-h-[34rem]" : "max-h-0"
          }`}
        >
          <nav className="flex flex-col gap-1 border-t border-brand-line px-4 py-3">
            {navLinks.map((link) =>
              link.label === "Alur Pengaduan" ? (
                <div key={link.href} className="flex flex-col gap-1">
                  <span className="px-3 pt-2 text-xs font-semibold uppercase tracking-wide text-brand-muted">
                    Alur Pengaduan
                  </span>
                  {alurPengaduan.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={`rounded-lg py-2 pl-6 pr-3 text-sm font-medium hover:bg-brand-cream hover:text-brand-red ${
                        isActive(item.href) ? "text-brand-red" : "text-brand-ink/80"
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={`rounded-lg px-3 py-2 text-sm font-medium hover:bg-brand-cream hover:text-brand-red ${
                    isActive(link.href) ? "text-brand-red" : "text-brand-ink/80"
                  }`}
                >
                  {link.label}
                </Link>
              ),
            )}
            <div className="mt-2 flex gap-3 px-3 pb-2">
              <Link href="/daftar" className="flex-1 rounded-full border border-brand-ink/15 py-2 text-center text-sm font-semibold">
                Daftar
              </Link>
              <Link href="/masuk" className="flex-1 rounded-full bg-brand-red py-2 text-center text-sm font-semibold text-white">
                Masuk
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}