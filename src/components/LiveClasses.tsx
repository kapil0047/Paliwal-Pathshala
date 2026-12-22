"use client";

import { useEffect, useState } from "react";
import {
  Bell,
  BellRing,
  CheckCircle2,
  ExternalLink,
  ArrowUpRight,
  Star,
  MessageCircleQuestion,
} from "lucide-react";
import {
  DEFAULT_LIVE_SESSIONS,
  LiveSession,
  YOUTUBE_URL,
} from "@/data/paliwalData";

interface LiveClassesProps {
  sessions?: LiveSession[];
  youtubeUrl?: string;
  handle?: string;
  onToast: (msg: string) => void;
}

export default function LiveClasses({
  sessions = DEFAULT_LIVE_SESSIONS,
  youtubeUrl = YOUTUBE_URL,
  handle = "@PaliwalPathshalaa",
  onToast,
}: LiveClassesProps) {
  const [reminders, setReminders] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const saved = localStorage.getItem("pp_reminders");
      if (saved) setReminders(JSON.parse(saved));
    } catch {}
  }, []);

  const toggleReminder = (key: string) => {
    setReminders((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      try {
        localStorage.setItem("pp_reminders", JSON.stringify(next));
      } catch {}
      onToast(
        next[key]
          ? "Class reminder saved! See you on YouTube Live."
          : "Reminder removed."
      );
      return next;
    });
  };

  return (
    <section
      id="live-classes"
      className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-wider text-amber-600">
            YouTube Live Series
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-navy-900 mt-1">
            Free Live Maths Sessions
          </h2>
        </div>
        <a
          href={youtubeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-navy-800 hover:text-amber-600 transition"
        >
          <span>Visit {handle} on YouTube</span>
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {sessions.map((session) => {
          const isDark = session.variant === "dark";
          const isReminded = !!reminders[session.id];
          return (
            <div
              key={session.id}
              className={
                isDark
                  ? "bg-gradient-to-br from-navy-900 to-navy-800 text-white rounded-2xl border border-navy-700 shadow-sm hover:shadow-md transition p-6 flex flex-col justify-between"
                  : "bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition p-6 flex flex-col justify-between"
              }
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span
                    className={
                      isDark
                        ? "inline-flex items-center gap-1.5 bg-amber-400/20 text-amber-300 border border-amber-400/40 text-xs font-bold px-3 py-1 rounded-full"
                        : "inline-flex items-center gap-1.5 bg-red-50 text-red-700 border border-red-200 text-xs font-bold px-3 py-1 rounded-full"
                    }
                  >
                    {isDark ? (
                      <Star className="w-3.5 h-3.5" />
                    ) : (
                      <span className="w-2 h-2 rounded-full bg-red-600" />
                    )}
                    {session.badge}
                  </span>
                  <span
                    className={
                      isDark
                        ? "text-xs font-bold text-amber-300 bg-white/10 px-2.5 py-1 rounded-full"
                        : "text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full"
                    }
                  >
                    {session.tag}
                  </span>
                </div>
                <h3
                  className={
                    isDark
                      ? "text-xl font-extrabold text-white"
                      : "text-xl font-extrabold text-navy-900"
                  }
                >
                  {session.title}
                </h3>
                <p
                  className={
                    isDark
                      ? "text-slate-300 text-sm mt-2 leading-relaxed"
                      : "text-slate-600 text-sm mt-2 leading-relaxed"
                  }
                >
                  {session.description}
                </p>
                <ul
                  className={
                    isDark
                      ? "mt-4 space-y-2 text-sm text-slate-200"
                      : "mt-4 space-y-2 text-sm text-slate-700"
                  }
                >
                  {session.bullets.map((b, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <CheckCircle2
                        className={
                          isDark
                            ? "w-4 h-4 text-amber-400 shrink-0"
                            : "w-4 h-4 text-emerald-600 shrink-0"
                        }
                      />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div
                className={
                  isDark
                    ? "mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center gap-3"
                    : "mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-3"
                }
              >
                <button
                  type="button"
                  onClick={() => toggleReminder(session.id)}
                  className={
                    isDark
                      ? `flex-1 inline-flex items-center justify-center gap-2 bg-amber-400 hover:bg-amber-300 text-navy-950 text-sm font-extrabold px-4 py-2.5 rounded-xl transition ${
                          isReminded ? "ring-2 ring-emerald-400" : ""
                        }`
                      : `flex-1 inline-flex items-center justify-center gap-2 bg-navy-900 hover:bg-navy-800 text-white text-sm font-bold px-4 py-2.5 rounded-xl transition ${
                          isReminded ? "ring-2 ring-emerald-400" : ""
                        }`
                  }
                >
                  {isReminded ? (
                    <>
                      <BellRing className="w-4 h-4" />
                      <span>Reminder Set</span>
                    </>
                  ) : (
                    <>
                      <Bell className="w-4 h-4" />
                      <span>Remind Me</span>
                    </>
                  )}
                </button>
                {isDark ? (
                  <a
                    href="#doubts"
                    className="inline-flex items-center justify-center gap-1.5 bg-white/10 hover:bg-white/15 text-white text-sm font-bold px-4 py-2.5 rounded-xl transition"
                  >
                    <span>Submit Doubt</span>
                    <MessageCircleQuestion className="w-4 h-4" />
                  </a>
                ) : (
                  <a
                    href={youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-navy-900 text-sm font-bold px-4 py-2.5 rounded-xl transition"
                  >
                    <span>Open Channel</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
