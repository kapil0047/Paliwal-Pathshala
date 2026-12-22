"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, PlayCircle, ShieldCheck } from "lucide-react";
import { DEFAULT_SITE_CONFIG, SiteConfig } from "@/data/paliwalData";

const NAV_LINKS = [
  { href: "#live-classes", label: "Live Classes" },
  { href: "#chapters", label: "Chapters" },
  { href: "#formulas", label: "Formula Vault" },
  { href: "#quiz", label: "Practice Quiz" },
  { href: "#doubts", label: "Ask a Doubt" },
];

export default function Navbar({
  site = DEFAULT_SITE_CONFIG,
}: {
  site?: SiteConfig;
}) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-navy-950/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-3 shrink-0 group">
          <img
            src="/images/paliwal-logo.png"
            alt="Paliwal Pathshala Logo"
            className="w-10 h-10 rounded-full ring-2 ring-amber-400/80 object-cover"
          />
          <div className="leading-tight">
            <div className="text-white font-extrabold text-base sm:text-lg tracking-tight group-hover:text-amber-300 transition">
              {site.brandName}
            </div>
            <div className="text-[11px] uppercase tracking-widest text-amber-400 font-semibold">
              {site.tagline}
            </div>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-200">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-amber-400 transition"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/admin"
            className="hidden sm:inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-amber-300 text-xs font-bold px-3 py-2 rounded-full transition border border-white/10"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Admin</span>
          </Link>
          <a
            href={site.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white text-xs sm:text-sm font-bold px-4 py-2 rounded-full transition shadow-sm"
          >
            <PlayCircle className="w-4 h-4" />
            <span>YouTube Live</span>
          </a>
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-200 hover:bg-white/10 transition"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-navy-900 border-t border-white/10 px-4 py-3 space-y-2">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block px-3 py-2 rounded-lg text-slate-100 hover:bg-white/10 text-sm font-medium"
            >
              {item.label}
            </a>
          ))}
          <Link
            href="/admin"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-amber-300 hover:bg-white/10 text-sm font-bold"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Admin Portal</span>
          </Link>
          <a
            href={site.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-red-600 hover:bg-red-500 text-white text-sm font-bold px-4 py-2.5 rounded-lg mt-2"
          >
            <PlayCircle className="w-4 h-4" />
            <span>Watch on YouTube ({site.handle})</span>
          </a>
        </div>
      )}
    </header>
  );
}
