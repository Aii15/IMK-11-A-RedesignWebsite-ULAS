"use client";

import Link from "next/link";
import { useState } from "react";
import { navLinks } from "@/lib/data/dummy";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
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

      <div className="border-b border-brand-line bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <Link href="/" className="shrink-0 text-2xl font-extrabold tracking-tight text-brand-red">
            ulas<span className="text-brand-ink">.</span>
          </Link>

          <nav className="hidden items-center gap-6 text-sm font-medium text-brand-ink/80 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`transition-colors hover:text-brand-red ${
                  link.label === "Home" ? "text-brand-red" : ""
                }`}
              >
                {link.label}
              </Link>
            ))}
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
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-brand-line lg:hidden"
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

        <div
          className={`overflow-hidden transition-all duration-300 ease-in-out lg:hidden ${
            mobileOpen ? "max-h-96" : "max-h-0"
          }`}
        >
          <nav className="flex flex-col gap-1 border-t border-brand-line px-4 py-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-lg px-3 py-2 text-sm font-medium text-brand-ink/80 hover:bg-brand-cream hover:text-brand-red"
              >
                {link.label}
              </Link>
            ))}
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