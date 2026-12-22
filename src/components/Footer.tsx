import Link from "next/link";
import { DEFAULT_SITE_CONFIG, SiteConfig } from "@/data/paliwalData";

export default function Footer({
  site = DEFAULT_SITE_CONFIG,
}: {
  site?: SiteConfig;
}) {
  return (
    <footer className="bg-navy-950 text-slate-300 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <img
            src="/images/paliwal-logo.png"
            alt="Paliwal Pathshala"
            className="w-10 h-10 rounded-full ring-2 ring-amber-400/60 object-cover"
          />
          <div>
            <div className="text-white font-extrabold">{site.brandName}</div>
            <div className="text-xs text-amber-400 font-semibold">
              {site.tagline} • {site.handle}
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-medium">
          <a href="#live-classes" className="hover:text-amber-400 transition">
            Live Classes
          </a>
          <a href="#chapters" className="hover:text-amber-400 transition">
            Chapters
          </a>
          <a href="#formulas" className="hover:text-amber-400 transition">
            Formulas
          </a>
          <a href="#quiz" className="hover:text-amber-400 transition">
            Practice Quiz
          </a>
          <Link href="/admin" className="hover:text-amber-400 transition">
            Admin Portal
          </Link>
          <a
            href={site.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber-400 hover:text-amber-300 font-bold"
          >
            YouTube Channel
          </a>
        </div>
      </div>
    </footer>
  );
}
