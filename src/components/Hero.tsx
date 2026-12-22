import { Radio, Sparkles, BookOpenCheck, Zap } from "lucide-react";
import { DEFAULT_SITE_CONFIG, SiteConfig } from "@/data/paliwalData";

export default function Hero({
  site = DEFAULT_SITE_CONFIG,
}: {
  site?: SiteConfig;
}) {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 text-white"
    >
      <div className="absolute inset-0 hero-grid pointer-events-none" />
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-amber-400/40 rounded-full px-4 py-1.5 text-xs sm:text-sm font-semibold text-amber-300">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
              <span>{site.heroBadge}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
              {site.heroTitlePrefix}{" "}
              <span className="text-amber-400">{site.heroTitleHighlight}</span>{" "}
              {site.heroTitleSuffix}
            </h1>

            <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
              {site.heroDescription}
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href="#live-classes"
                className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-navy-950 font-extrabold px-6 py-3.5 rounded-xl transition shadow-lg shadow-amber-500/20"
              >
                <Radio className="w-5 h-5" />
                <span>Explore Free Live Classes</span>
              </a>
              <a
                href="#quiz"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold px-6 py-3.5 rounded-xl transition"
              >
                <Sparkles className="w-5 h-5 text-amber-400" />
                <span>Take Practice Quiz</span>
              </a>
            </div>

            <div className="grid grid-cols-3 gap-3 sm:gap-5 pt-4 border-t border-white/10 max-w-lg">
              <div>
                <div className="text-xl sm:text-2xl font-black text-amber-400">
                  100% Free
                </div>
                <div className="text-xs text-slate-300">YouTube Live Access</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-black text-white">
                  Class 10th
                </div>
                <div className="text-xs text-slate-300">Board Exam Focus</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-black text-emerald-400">
                  Live Q&amp;A
                </div>
                <div className="text-xs text-slate-300">On-the-Spot Doubts</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-sm">
              <div className="absolute -inset-2 bg-gradient-to-tr from-amber-500/30 via-sky-400/20 to-orange-500/30 rounded-3xl blur-xl" />
              <div className="relative bg-navy-900/90 border border-white/15 rounded-3xl p-4 shadow-2xl">
                <div className="relative overflow-hidden rounded-2xl">
                  <img
                    src="/images/paliwal-teacher.jpg"
                    alt="Paliwal Pathshala Maths Educator"
                    className="w-full h-auto object-cover rounded-2xl"
                  />
                  <div className="absolute bottom-3 left-3 right-3 bg-navy-950/85 backdrop-blur-md border border-amber-400/40 rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-2">
                    <div>
                      <div className="text-white font-bold text-sm">
                        {site.brandName}
                      </div>
                      <div className="text-amber-300 text-xs font-medium">
                        {site.handle}
                      </div>
                    </div>
                    {site.isLiveBadge && (
                      <span className="inline-flex items-center gap-1.5 bg-red-600 text-white text-[11px] font-bold px-2.5 py-1 rounded-full">
                        <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                        LIVE
                      </span>
                    )}
                  </div>
                </div>
                <div className="mt-3.5 grid grid-cols-2 gap-2.5 text-xs">
                  <div className="bg-white/5 border border-white/10 rounded-xl p-2.5 flex items-center gap-2">
                    <BookOpenCheck className="w-4 h-4 text-amber-400 shrink-0" />
                    <span className="text-slate-200 font-medium">
                      Concept Clarity
                    </span>
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded-xl p-2.5 flex items-center gap-2">
                    <Zap className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span className="text-slate-200 font-medium">
                      Smart Tricks
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
