"use client";

import { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, Circle, Search } from "lucide-react";
import { CHAPTERS, Chapter, UNITS } from "@/data/paliwalData";

interface ChapterTrackerProps {
  chapters?: Chapter[];
  onJumpToFormula: (unit: string) => void;
}

export default function ChapterTracker({
  chapters = CHAPTERS,
  onJumpToFormula,
}: ChapterTrackerProps) {
  const [revised, setRevised] = useState<Record<string, boolean>>({
    trig: true,
  });
  const [activeUnit, setActiveUnit] = useState<string>("All Chapters");
  const [search, setSearch] = useState<string>("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("pp_revised");
      if (saved) setRevised(JSON.parse(saved));
    } catch {}
  }, []);

  const toggleChapter = (id: string) => {
    setRevised((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem("pp_revised", JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const q = search.trim().toLowerCase();
  const filtered = chapters.filter((ch) => {
    const matchUnit = activeUnit === "All Chapters" || ch.unit === activeUnit;
    const matchSearch =
      !q ||
      ch.title.toLowerCase().includes(q) ||
      ch.topics.toLowerCase().includes(q);
    return matchUnit && matchSearch;
  });

  const revisedCount = chapters.filter((c) => revised[c.id]).length;
  const pct =
    chapters.length > 0 ? Math.round((revisedCount / chapters.length) * 100) : 0;

  return (
    <section id="chapters" className="bg-white border-y border-slate-200 py-14 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-amber-600">
              Class 10th Syllabus
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-navy-900 mt-1">
              Chapter-Wise Prep Tracker
            </h2>
            <p className="text-slate-600 text-sm mt-1">
              Check off chapters as you revise them to track your Board Exam
              readiness.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 w-full lg:w-80">
            <div className="flex items-center justify-between text-xs font-bold mb-2">
              <span className="text-navy-900">Board Readiness</span>
              <span className="text-amber-600">
                {revisedCount} / {CHAPTERS.length} Revised ({pct}%)
              </span>
            </div>
            <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-amber-400 to-orange-500 rounded-full transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-between items-stretch sm:items-center mb-6">
          <div className="flex flex-wrap gap-2">
            {UNITS.map((unit) => {
              const active = activeUnit === unit;
              return (
                <button
                  key={unit}
                  type="button"
                  onClick={() => setActiveUnit(unit)}
                  className={`text-xs font-bold px-3.5 py-2 rounded-full transition ${
                    active
                      ? "bg-navy-900 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {unit}
                </button>
              );
            })}
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search chapters..."
              className="w-full pl-10 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-10 text-slate-500 text-sm">
            No chapters match your filter. Try clearing the search box.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filtered.map((ch) => {
              const done = !!revised[ch.id];
              return (
                <div
                  key={ch.id}
                  className={`rounded-2xl border p-4 flex flex-col justify-between transition hover:shadow-sm ${
                    done
                      ? "border-emerald-300 bg-emerald-50/40"
                      : "border-slate-200 bg-slate-50/60"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span
                        className={`text-[11px] font-bold uppercase tracking-wide px-2.5 py-0.5 rounded-full ${
                          done
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {ch.tag}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleChapter(ch.id)}
                        className={`inline-flex items-center gap-1 text-xs font-bold transition ${
                          done
                            ? "text-emerald-700"
                            : "text-slate-500 hover:text-navy-900"
                        }`}
                      >
                        {done ? (
                          <CheckCircle2 className="w-4 h-4" />
                        ) : (
                          <Circle className="w-4 h-4" />
                        )}
                        <span>{done ? "Revised" : "Mark Done"}</span>
                      </button>
                    </div>
                    <h3 className="font-extrabold text-navy-900 text-base leading-snug">
                      {ch.title}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                      {ch.topics}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onJumpToFormula(ch.unit)}
                    className="mt-4 pt-3 border-t border-slate-200/80 text-xs font-bold text-navy-800 hover:text-amber-600 inline-flex items-center gap-1 transition text-left"
                  >
                    <span>View Key Formulas</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
