"use client";

import { useState } from "react";
import { T, Img, useSite } from "../lib/site";

const navHrefs = ["#kempy", "#krouzky", "#vyhody", "#faq", "#kontakt"];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { c } = useSite();

  return (
    <header className="relative z-50">
      {/* Jemný informační proužek – zachovává důležité oznámení, ale nepřebíjí navigaci. */}
      <div className="bg-[#14232b] text-white/85 text-[10px] sm:text-[11px] text-center py-2 px-4 font-semibold tracking-[0.12em] uppercase">
        <span className="inline-flex items-center justify-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-[#F07228] shadow-[0_0_0_3px_rgba(240,114,40,.16)]" />
          <T p="navbar.announcement" />
        </span>
      </div>

      <nav
        aria-label="Hlavní navigace"
        className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur-xl"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-5 py-3.5 sm:px-6 lg:px-8">
          {/* Logo */}
          <a
            href="/"
            aria-label="Motus Plzeň – úvodní stránka"
            className="shrink-0 rounded-lg outline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#2CB5CA]"
          >
            <Img p="navbar.logo" alt="Motus Plzeň" className="h-10 w-auto sm:h-11" />
          </a>

          {/* Desktop navigace */}
          <div className="hidden items-center gap-1 rounded-full border border-slate-200/80 bg-slate-50/80 p-1 md:flex">
            {c.navbar.links.map((_, i) => (
              <a
                key={i}
                href={navHrefs[i] ?? "#"}
                className="rounded-full px-3.5 py-2 text-[11px] font-bold tracking-[0.09em] text-slate-600 transition-all duration-200 hover:bg-white hover:text-[#14232b] hover:shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#2CB5CA] lg:px-4"
              >
                <T p={`navbar.links.${i}.label`} />
              </a>
            ))}
          </div>

          {/* CTA a mobilní menu */}
          <div className="flex shrink-0 items-center gap-3">
            <a
              href="#registrace"
              className="hidden items-center gap-2 rounded-full bg-[#14232b] px-5 py-3 text-[11px] font-extrabold tracking-[0.08em] text-white shadow-[0_5px_16px_rgba(20,35,43,.13)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#243b46] hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2CB5CA] sm:inline-flex"
            >
              PŘIHLÁSIT DÍTĚ
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>

            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-800 transition-colors hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2CB5CA] md:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Zavřít menu" : "Otevřít menu"}
              aria-expanded={menuOpen}
              aria-controls="motus-mobile-menu"
            >
              {menuOpen ? (
                <svg width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6L6 18" />
                </svg>
              ) : (
                <svg width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobilní navigace */}
        {menuOpen && (
          <div id="motus-mobile-menu" className="border-t border-slate-100 bg-white px-5 pb-5 pt-3 shadow-xl md:hidden">
            <div className="mx-auto flex max-w-7xl flex-col gap-1">
              {c.navbar.links.map((_, i) => (
                <a
                  key={i}
                  href={navHrefs[i] ?? "#"}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl px-4 py-3 text-xs font-bold tracking-[0.1em] text-slate-700 transition-colors hover:bg-slate-50 hover:text-[#14232b]"
                >
                  <T p={`navbar.links.${i}.label`} />
                </a>
              ))}
              <a
                href="#registrace"
                onClick={() => setMenuOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#14232b] px-5 py-3.5 text-xs font-extrabold tracking-[0.08em] text-white transition-colors hover:bg-[#243b46]"
              >
                PŘIHLÁSIT DÍTĚ
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
