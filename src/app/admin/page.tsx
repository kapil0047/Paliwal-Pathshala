"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  FileText,
  HelpCircle,
  LayoutDashboard,
  Lock,
  LogOut,
  MessageSquare,
  Plus,
  Radio,
  RotateCcw,
  Save,
  Trash2,
} from "lucide-react";
import {
  Chapter,
  DEFAULT_SITE_DATA,
  FormulaItem,
  LiveSession,
  QuizQuestion,
  SiteData,
  UNITS,
} from "@/data/paliwalData";

type AdminTab =
  | "site"
  | "live"
  | "chapters"
  | "formulas"
  | "quiz"
  | "doubts";

const TABS: { id: AdminTab; label: string; icon: typeof LayoutDashboard }[] = [
  { id: "site", label: "Site & Hero", icon: LayoutDashboard },
  { id: "live", label: "Live Classes", icon: Radio },
  { id: "chapters", label: "Chapters", icon: BookOpen },
  { id: "formulas", label: "Formula Vault", icon: FileText },
  { id: "quiz", label: "Practice Quiz", icon: HelpCircle },
  { id: "doubts", label: "Student Doubts", icon: MessageSquare },
];

export default function AdminPortalPage() {
  const [mounted, setMounted] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");

  const [data, setData] = useState<SiteData>(DEFAULT_SITE_DATA);
  const [activeTab, setActiveTab] = useState<AdminTab>("site");
  const [activeFormulaUnit, setActiveFormulaUnit] = useState("Trigonometry");
  const [newFormulaUnit, setNewFormulaUnit] = useState("");
  const [saving, setSaving] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  useEffect(() => {
    setMounted(true);
    Promise.all([
      fetch("/api/admin/auth", { cache: "no-store" }).then((r) => r.json()),
      fetch("/api/site-data", { cache: "no-store" }).then((r) => r.json()),
    ])
      .then(([authRes, siteRes]: [{ authenticated?: boolean }, SiteData]) => {
        setAuthenticated(!!authRes?.authenticated);
        if (siteRes?.site) {
          setData(siteRes);
          const keys = Object.keys(siteRes.formulas || {});
          if (keys.length > 0) setActiveFormulaUnit(keys[0]);
        }
      })
      .catch(() => {})
      .finally(() => setAuthChecked(true));
  }, []);

  if (!mounted) {
    return <main className="min-h-screen bg-navy-950" />;
  }

  const updateData = (updater: (prev: SiteData) => SiteData) => {
    setData((prev) => updater(prev));
    setDirty(true);
  };

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError("");
    const res = await fetch("/api/admin/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (res.ok) {
      setAuthenticated(true);
      setPassword("");
      showToast("Logged in to Admin Portal");
    } else {
      setAuthError("Incorrect password. Please try again.");
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthenticated(false);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/site-data", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        const saved = (await res.json()) as SiteData;
        setData(saved);
        setDirty(false);
        showToast("All changes saved & published to website!");
      } else {
        showToast("Failed to save. Please check login.");
      }
    } catch {
      showToast("Error saving changes.");
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    if (
      !window.confirm(
        "Reset all site content, chapters, formulas, quiz, and doubts back to defaults?"
      )
    ) {
      return;
    }
    setSaving(true);
    try {
      const res = await fetch("/api/site-data", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reset: true }),
      });
      if (res.ok) {
        const resetData = (await res.json()) as SiteData;
        setData(resetData);
        setDirty(false);
        showToast("Website reset to default content.");
      }
    } finally {
      setSaving(false);
    }
  };

  if (!authChecked) {
    return (
      <main className="min-h-screen bg-navy-950 flex items-center justify-center text-white">
        <div className="text-sm font-semibold text-slate-300">
          Loading Admin Portal...
        </div>
      </main>
    );
  }

  if (!authenticated) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-7 sm:p-8 border border-slate-200">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-11 h-11 rounded-2xl bg-navy-900 text-amber-400 flex items-center justify-center">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl font-black text-navy-900">
                Paliwal Pathshala Admin
              </h1>
              <p className="text-xs text-slate-500">
                Sign in to edit website content &amp; doubts
              </p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="adminPassword"
                className="block text-xs font-bold text-slate-700 mb-1.5"
              >
                Admin Password
              </label>
              <input
                id="adminPassword"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                className="w-full px-4 py-3 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
            </div>

            {authError && (
              <p className="text-xs font-semibold text-red-600">{authError}</p>
            )}

            <button
              type="submit"
              className="w-full bg-navy-900 hover:bg-navy-800 text-white font-bold text-sm py-3 rounded-xl transition"
            >
              Unlock Admin Portal
            </button>
          </form>

          <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-end text-xs text-slate-500">
            <Link
              href="/"
              className="inline-flex items-center gap-1 font-bold text-navy-800 hover:text-amber-600"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Site
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const formulaUnits = Object.keys(data.formulas);
  const currentFormulas = data.formulas[activeFormulaUnit] || [];
  const unitOptions = UNITS.filter((u) => u !== "All Chapters");

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      <header className="sticky top-0 z-40 bg-navy-950 text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold bg-white/10 hover:bg-white/20 px-3 py-2 rounded-xl transition"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Site</span>
            </Link>
            <div>
              <div className="font-black text-sm sm:text-base flex items-center gap-2">
                <span>Admin Portal</span>
                {dirty && (
                  <span className="text-[10px] font-bold bg-amber-400 text-navy-950 px-2 py-0.5 rounded-full">
                    Unsaved changes
                  </span>
                )}
              </div>
              <div className="text-[11px] text-amber-300">
                {data.site.brandName}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/"
              target="_blank"
              className="hidden md:inline-flex items-center gap-1.5 text-xs font-bold text-slate-200 hover:text-amber-300 px-3 py-2 rounded-xl transition"
            >
              <span>Preview</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
            <button
              type="button"
              onClick={handleReset}
              disabled={saving}
              className="inline-flex items-center gap-1.5 text-xs font-bold bg-white/10 hover:bg-white/20 text-slate-200 px-3 py-2 rounded-xl transition"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Reset</span>
            </button>
            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold bg-amber-400 hover:bg-amber-300 text-navy-950 px-4 py-2 rounded-xl transition shadow-sm disabled:opacity-60"
            >
              <Save className="w-4 h-4" />
              <span>{saving ? "Saving..." : "Save Changes"}</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              title="Logout"
              className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-white/10 hover:bg-red-500/80 text-white transition"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 flex-1">
        <div className="flex flex-wrap gap-2 mb-6">
          {TABS.map((t) => {
            const Icon = t.icon;
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
                  active
                    ? "bg-navy-900 text-white shadow-sm"
                    : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
                }`}
              >
                <Icon
                  className={`w-4 h-4 ${
                    active ? "text-amber-400" : "text-slate-500"
                  }`}
                />
                <span>{t.label}</span>
                {t.id === "doubts" && (
                  <span className="bg-amber-400 text-navy-950 text-[10px] font-black px-1.5 py-0.5 rounded-full">
                    {data.doubts.length}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* 1. SITE & HERO */}
        {activeTab === "site" && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5">
            <h2 className="text-lg font-black text-navy-900">
              Site Branding &amp; Hero Section
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Brand Name
                </label>
                <input
                  type="text"
                  value={data.site.brandName}
                  onChange={(e) =>
                    updateData((prev) => ({
                      ...prev,
                      site: { ...prev.site, brandName: e.target.value },
                    }))
                  }
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Tagline
                </label>
                <input
                  type="text"
                  value={data.site.tagline}
                  onChange={(e) =>
                    updateData((prev) => ({
                      ...prev,
                      site: { ...prev.site, tagline: e.target.value },
                    }))
                  }
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Channel Handle
                </label>
                <input
                  type="text"
                  value={data.site.handle}
                  onChange={(e) =>
                    updateData((prev) => ({
                      ...prev,
                      site: { ...prev.site, handle: e.target.value },
                    }))
                  }
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  YouTube URL
                </label>
                <input
                  type="url"
                  value={data.site.youtubeUrl}
                  onChange={(e) =>
                    updateData((prev) => ({
                      ...prev,
                      site: { ...prev.site, youtubeUrl: e.target.value },
                    }))
                  }
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Hero Top Badge Text
                </label>
                <input
                  type="text"
                  value={data.site.heroBadge}
                  onChange={(e) =>
                    updateData((prev) => ({
                      ...prev,
                      site: { ...prev.site, heroBadge: e.target.value },
                    }))
                  }
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Hero Heading (Start)
                </label>
                <input
                  type="text"
                  value={data.site.heroTitlePrefix}
                  onChange={(e) =>
                    updateData((prev) => ({
                      ...prev,
                      site: { ...prev.site, heroTitlePrefix: e.target.value },
                    }))
                  }
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Hero Heading (Amber Highlight)
                </label>
                <input
                  type="text"
                  value={data.site.heroTitleHighlight}
                  onChange={(e) =>
                    updateData((prev) => ({
                      ...prev,
                      site: {
                        ...prev.site,
                        heroTitleHighlight: e.target.value,
                      },
                    }))
                  }
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Hero Heading (End)
                </label>
                <input
                  type="text"
                  value={data.site.heroTitleSuffix}
                  onChange={(e) =>
                    updateData((prev) => ({
                      ...prev,
                      site: { ...prev.site, heroTitleSuffix: e.target.value },
                    }))
                  }
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Hero Description
                </label>
                <textarea
                  rows={3}
                  value={data.site.heroDescription}
                  onChange={(e) =>
                    updateData((prev) => ({
                      ...prev,
                      site: { ...prev.site, heroDescription: e.target.value },
                    }))
                  }
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>
              <div className="md:col-span-2 flex items-center gap-3 pt-1">
                <input
                  id="isLiveBadge"
                  type="checkbox"
                  checked={data.site.isLiveBadge}
                  onChange={(e) =>
                    updateData((prev) => ({
                      ...prev,
                      site: { ...prev.site, isLiveBadge: e.target.checked },
                    }))
                  }
                  className="w-4 h-4 accent-amber-500"
                />
                <label
                  htmlFor="isLiveBadge"
                  className="text-sm font-semibold text-slate-700"
                >
                  Show red &quot;LIVE&quot; badge on educator card
                </label>
              </div>
            </div>
          </div>
        )}

        {/* 2. LIVE CLASSES */}
        {activeTab === "live" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-black text-navy-900">
                Free Live Maths Sessions ({data.liveSessions.length})
              </h2>
              <button
                type="button"
                onClick={() =>
                  updateData((prev) => ({
                    ...prev,
                    liveSessions: [
                      ...prev.liveSessions,
                      {
                        id: `session-${Date.now()}`,
                        badge: "SPECIAL CLASS",
                        tag: "FREE",
                        title: "New Live Maths Session",
                        description: "Describe what students will learn.",
                        bullets: ["Topic 1", "Topic 2", "Live Q&A"],
                        variant: "light",
                      },
                    ],
                  }))
                }
                className="inline-flex items-center gap-1.5 bg-navy-900 text-white text-xs font-bold px-3.5 py-2 rounded-xl hover:bg-navy-800"
              >
                <Plus className="w-4 h-4" />
                Add Session Card
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {data.liveSessions.map((session: LiveSession, sIdx: number) => (
                <div
                  key={session.id}
                  className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-amber-600 uppercase">
                      Session #{sIdx + 1}
                    </span>
                    <div className="flex items-center gap-2">
                      <select
                        value={session.variant}
                        onChange={(e) =>
                          updateData((prev) => ({
                            ...prev,
                            liveSessions: prev.liveSessions.map((s, i) =>
                              i === sIdx
                                ? {
                                    ...s,
                                    variant: e.target.value as "light" | "dark",
                                  }
                                : s
                            ),
                          }))
                        }
                        className="text-xs font-bold bg-slate-100 border border-slate-200 rounded-lg px-2.5 py-1"
                      >
                        <option value="light">Light Card</option>
                        <option value="dark">Dark Navy Card</option>
                      </select>
                      <button
                        type="button"
                        onClick={() =>
                          updateData((prev) => ({
                            ...prev,
                            liveSessions: prev.liveSessions.filter(
                              (_, i) => i !== sIdx
                            ),
                          }))
                        }
                        className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg"
                        title="Delete session"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={session.badge}
                      placeholder="Badge"
                      onChange={(e) =>
                        updateData((prev) => ({
                          ...prev,
                          liveSessions: prev.liveSessions.map((s, i) =>
                            i === sIdx ? { ...s, badge: e.target.value } : s
                          ),
                        }))
                      }
                      className="px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
                    />
                    <input
                      type="text"
                      value={session.tag}
                      placeholder="Right Tag"
                      onChange={(e) =>
                        updateData((prev) => ({
                          ...prev,
                          liveSessions: prev.liveSessions.map((s, i) =>
                            i === sIdx ? { ...s, tag: e.target.value } : s
                          ),
                        }))
                      }
                      className="px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
                    />
                  </div>
                  <input
                    type="text"
                    value={session.title}
                    placeholder="Title"
                    onChange={(e) =>
                      updateData((prev) => ({
                        ...prev,
                        liveSessions: prev.liveSessions.map((s, i) =>
                          i === sIdx ? { ...s, title: e.target.value } : s
                        ),
                      }))
                    }
                    className="w-full px-3 py-2 text-sm font-bold bg-slate-50 border border-slate-200 rounded-xl"
                  />
                  <textarea
                    rows={2}
                    value={session.description}
                    placeholder="Description"
                    onChange={(e) =>
                      updateData((prev) => ({
                        ...prev,
                        liveSessions: prev.liveSessions.map((s, i) =>
                          i === sIdx ? { ...s, description: e.target.value } : s
                        ),
                      }))
                    }
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
                  />
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">
                      Bullet Points (one per line)
                    </label>
                    <textarea
                      rows={3}
                      value={session.bullets.join("\n")}
                      onChange={(e) =>
                        updateData((prev) => ({
                          ...prev,
                          liveSessions: prev.liveSessions.map((s, i) =>
                            i === sIdx
                              ? { ...s, bullets: e.target.value.split("\n") }
                              : s
                          ),
                        }))
                      }
                      className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 3. CHAPTERS */}
        {activeTab === "chapters" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-black text-navy-900">
                Chapters ({data.chapters.length})
              </h2>
              <button
                type="button"
                onClick={() =>
                  updateData((prev) => ({
                    ...prev,
                    chapters: [
                      ...prev.chapters,
                      {
                        id: `ch-${Date.now()}`,
                        title: "New Chapter",
                        unit: "Algebra",
                        tag: "Important",
                        topics: "Key concepts & board questions",
                      },
                    ],
                  }))
                }
                className="inline-flex items-center gap-1.5 bg-navy-900 text-white text-xs font-bold px-3.5 py-2 rounded-xl hover:bg-navy-800"
              >
                <Plus className="w-4 h-4" />
                Add Chapter
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {data.chapters.map((ch: Chapter, idx: number) => (
                <div
                  key={ch.id}
                  className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-amber-600">
                      Chapter #{idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateData((prev) => ({
                          ...prev,
                          chapters: prev.chapters.filter((_, i) => i !== idx),
                        }))
                      }
                      className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <input
                    type="text"
                    value={ch.title}
                    placeholder="Chapter Title"
                    onChange={(e) =>
                      updateData((prev) => ({
                        ...prev,
                        chapters: prev.chapters.map((c, i) =>
                          i === idx ? { ...c, title: e.target.value } : c
                        ),
                      }))
                    }
                    className="w-full px-3 py-2 text-sm font-bold bg-slate-50 border border-slate-200 rounded-xl"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <select
                      value={ch.unit}
                      onChange={(e) =>
                        updateData((prev) => ({
                          ...prev,
                          chapters: prev.chapters.map((c, i) =>
                            i === idx ? { ...c, unit: e.target.value } : c
                          ),
                        }))
                      }
                      className="px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
                    >
                      {unitOptions.map((u) => (
                        <option key={u} value={u}>
                          {u}
                        </option>
                      ))}
                    </select>
                    <input
                      type="text"
                      value={ch.tag}
                      placeholder="Badge Tag"
                      onChange={(e) =>
                        updateData((prev) => ({
                          ...prev,
                          chapters: prev.chapters.map((c, i) =>
                            i === idx ? { ...c, tag: e.target.value } : c
                          ),
                        }))
                      }
                      className="px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
                    />
                  </div>
                  <input
                    type="text"
                    value={ch.topics}
                    placeholder="Covered Topics"
                    onChange={(e) =>
                      updateData((prev) => ({
                        ...prev,
                        chapters: prev.chapters.map((c, i) =>
                          i === idx ? { ...c, topics: e.target.value } : c
                        ),
                      }))
                    }
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 4. FORMULAS */}
        {activeTab === "formulas" && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                {formulaUnits.map((unit) => (
                  <button
                    key={unit}
                    type="button"
                    onClick={() => setActiveFormulaUnit(unit)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                      activeFormulaUnit === unit
                        ? "bg-amber-400 text-navy-950"
                        : "bg-white border border-slate-200 text-slate-700"
                    }`}
                  >
                    {unit} ({data.formulas[unit]?.length || 0})
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={newFormulaUnit}
                  onChange={(e) => setNewFormulaUnit(e.target.value)}
                  placeholder="New Topic Tab..."
                  className="px-3 py-2 text-xs bg-white border border-slate-200 rounded-xl"
                />
                <button
                  type="button"
                  onClick={() => {
                    const u = newFormulaUnit.trim();
                    if (!u || data.formulas[u]) return;
                    updateData((prev) => ({
                      ...prev,
                      formulas: { ...prev.formulas, [u]: [] },
                    }));
                    setActiveFormulaUnit(u);
                    setNewFormulaUnit("");
                  }}
                  className="bg-white border border-slate-200 px-3 py-2 rounded-xl text-xs font-bold hover:bg-slate-50"
                >
                  + Topic
                </button>
                <button
                  type="button"
                  onClick={() =>
                    updateData((prev) => ({
                      ...prev,
                      formulas: {
                        ...prev.formulas,
                        [activeFormulaUnit]: [
                          ...(prev.formulas[activeFormulaUnit] || []),
                          {
                            name: "New Formula",
                            expr: "a² + b² = c²",
                            note: "Short exam tip",
                          },
                        ],
                      },
                    }))
                  }
                  className="inline-flex items-center gap-1.5 bg-navy-900 text-white text-xs font-bold px-3.5 py-2 rounded-xl hover:bg-navy-800"
                >
                  <Plus className="w-4 h-4" />
                  Add Formula
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentFormulas.map((f: FormulaItem, idx: number) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-amber-600">
                      Formula #{idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateData((prev) => ({
                          ...prev,
                          formulas: {
                            ...prev.formulas,
                            [activeFormulaUnit]: (
                              prev.formulas[activeFormulaUnit] || []
                            ).filter((_, i) => i !== idx),
                          },
                        }))
                      }
                      className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <input
                    type="text"
                    value={f.name}
                    placeholder="Formula Name"
                    onChange={(e) =>
                      updateData((prev) => ({
                        ...prev,
                        formulas: {
                          ...prev.formulas,
                          [activeFormulaUnit]: (
                            prev.formulas[activeFormulaUnit] || []
                          ).map((item, i) =>
                            i === idx ? { ...item, name: e.target.value } : item
                          ),
                        },
                      }))
                    }
                    className="w-full px-3 py-2 text-xs font-bold bg-slate-50 border border-slate-200 rounded-xl"
                  />
                  <input
                    type="text"
                    value={f.expr}
                    placeholder="Expression"
                    onChange={(e) =>
                      updateData((prev) => ({
                        ...prev,
                        formulas: {
                          ...prev.formulas,
                          [activeFormulaUnit]: (
                            prev.formulas[activeFormulaUnit] || []
                          ).map((item, i) =>
                            i === idx ? { ...item, expr: e.target.value } : item
                          ),
                        },
                      }))
                    }
                    className="w-full px-3 py-2 text-sm font-mono bg-navy-950 text-amber-300 rounded-xl"
                  />
                  <input
                    type="text"
                    value={f.note}
                    placeholder="Short Tip / Note"
                    onChange={(e) =>
                      updateData((prev) => ({
                        ...prev,
                        formulas: {
                          ...prev.formulas,
                          [activeFormulaUnit]: (
                            prev.formulas[activeFormulaUnit] || []
                          ).map((item, i) =>
                            i === idx ? { ...item, note: e.target.value } : item
                          ),
                        },
                      }))
                    }
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 5. PRACTICE QUIZ */}
        {activeTab === "quiz" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-black text-navy-900">
                Quiz Questions ({data.quizQuestions.length})
              </h2>
              <button
                type="button"
                onClick={() =>
                  updateData((prev) => ({
                    ...prev,
                    quizQuestions: [
                      ...prev.quizQuestions,
                      {
                        topic: "Trigonometry",
                        q: "New Maths Question?",
                        options: ["Option A", "Option B", "Option C", "Option D"],
                        answer: 0,
                        trick: "Explain the smart trick here.",
                      },
                    ],
                  }))
                }
                className="inline-flex items-center gap-1.5 bg-navy-900 text-white text-xs font-bold px-3.5 py-2 rounded-xl hover:bg-navy-800"
              >
                <Plus className="w-4 h-4" />
                Add Question
              </button>
            </div>

            <div className="space-y-4">
              {data.quizQuestions.map((q: QuizQuestion, qIdx: number) => (
                <div
                  key={qIdx}
                  className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-amber-600">
                      Question #{qIdx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateData((prev) => ({
                          ...prev,
                          quizQuestions: prev.quizQuestions.filter(
                            (_, i) => i !== qIdx
                          ),
                        }))
                      }
                      className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <input
                      type="text"
                      value={q.topic}
                      placeholder="Topic"
                      onChange={(e) =>
                        updateData((prev) => ({
                          ...prev,
                          quizQuestions: prev.quizQuestions.map((item, i) =>
                            i === qIdx
                              ? { ...item, topic: e.target.value }
                              : item
                          ),
                        }))
                      }
                      className="px-3 py-2 text-xs font-bold bg-slate-50 border border-slate-200 rounded-xl"
                    />
                    <input
                      type="text"
                      value={q.q}
                      placeholder="Question text"
                      onChange={(e) =>
                        updateData((prev) => ({
                          ...prev,
                          quizQuestions: prev.quizQuestions.map((item, i) =>
                            i === qIdx ? { ...item, q: e.target.value } : item
                          ),
                        }))
                      }
                      className="sm:col-span-2 px-3 py-2 text-sm font-semibold bg-slate-50 border border-slate-200 rounded-xl"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                    {q.options.map((opt, oIdx) => (
                      <div key={oIdx} className="flex items-center gap-1.5">
                        <input
                          type="radio"
                          name={`correct-${qIdx}`}
                          checked={q.answer === oIdx}
                          onChange={() =>
                            updateData((prev) => ({
                              ...prev,
                              quizQuestions: prev.quizQuestions.map((item, i) =>
                                i === qIdx ? { ...item, answer: oIdx } : item
                              ),
                            }))
                          }
                          title="Mark as correct answer"
                          className="accent-emerald-600"
                        />
                        <input
                          type="text"
                          value={opt}
                          onChange={(e) =>
                            updateData((prev) => ({
                              ...prev,
                              quizQuestions: prev.quizQuestions.map((item, i) =>
                                i === qIdx
                                  ? {
                                      ...item,
                                      options: item.options.map((o, oi) =>
                                        oi === oIdx ? e.target.value : o
                                      ),
                                    }
                                  : item
                              ),
                            }))
                          }
                          className={`w-full px-2.5 py-2 text-xs rounded-xl border ${
                            q.answer === oIdx
                              ? "bg-emerald-50 border-emerald-400 font-bold"
                              : "bg-slate-50 border-slate-200"
                          }`}
                        />
                      </div>
                    ))}
                  </div>

                  <input
                    type="text"
                    value={q.trick}
                    placeholder="Smart Trick explanation"
                    onChange={(e) =>
                      updateData((prev) => ({
                        ...prev,
                        quizQuestions: prev.quizQuestions.map((item, i) =>
                          i === qIdx ? { ...item, trick: e.target.value } : item
                        ),
                      }))
                    }
                    className="w-full px-3 py-2 text-xs bg-amber-50/60 border border-amber-200 rounded-xl"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 6. STUDENT DOUBTS */}
        {activeTab === "doubts" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-black text-navy-900">
                Student Doubt Queue ({data.doubts.length})
              </h2>
              <span className="text-xs text-slate-500">
                Reply, mark answered, or delete spam doubts — then click Save
                Changes
              </span>
            </div>

            {data.doubts.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-sm text-slate-500">
                No doubts in the queue right now.
              </div>
            ) : (
              <div className="space-y-3">
                {data.doubts.map((d) => (
                  <div
                    key={d.id}
                    className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-3"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-bold text-sm text-navy-900">
                            {d.name}
                          </span>
                          <span className="text-[11px] font-bold bg-navy-900/5 text-navy-800 px-2.5 py-0.5 rounded-full">
                            {d.chapter}
                          </span>
                          <span className="text-[11px] font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full">
                            {d.votes} votes
                          </span>
                        </div>
                        <p className="text-sm text-slate-700">{d.text}</p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            updateData((prev) => ({
                              ...prev,
                              doubts: prev.doubts.map((item) =>
                                item.id === d.id
                                  ? { ...item, resolved: !item.resolved }
                                  : item
                              ),
                            }))
                          }
                          className={`inline-flex items-center gap-1 text-xs font-bold px-3 py-1.5 rounded-xl border transition ${
                            d.resolved
                              ? "bg-emerald-50 border-emerald-400 text-emerald-700"
                              : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
                          }`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>{d.resolved ? "Answered" : "Mark Answered"}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            updateData((prev) => ({
                              ...prev,
                              doubts: prev.doubts.filter(
                                (item) => item.id !== d.id
                              ),
                            }))
                          }
                          className="inline-flex items-center gap-1 text-xs font-bold px-3 py-1.5 rounded-xl bg-red-50 text-red-700 border border-red-200 hover:bg-red-100"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>

                    <input
                      type="text"
                      value={d.reply || ""}
                      onChange={(e) =>
                        updateData((prev) => ({
                          ...prev,
                          doubts: prev.doubts.map((item) =>
                            item.id === d.id
                              ? { ...item, reply: e.target.value }
                              : item
                          ),
                        }))
                      }
                      placeholder="Write Sir's reply (optional, shown under the doubt on the website)..."
                      className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 bg-navy-900 text-white border border-amber-400/50 shadow-lg rounded-xl px-4 py-3 text-xs sm:text-sm font-semibold flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400 shrink-0" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
