"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import LiveClasses from "@/components/LiveClasses";
import ChapterTracker from "@/components/ChapterTracker";
import FormulaVault from "@/components/FormulaVault";
import PracticeQuiz from "@/components/PracticeQuiz";
import DoubtBoard from "@/components/DoubtBoard";
import Footer from "@/components/Footer";
import { DEFAULT_SITE_DATA, SiteData } from "@/data/paliwalData";

export default function HomePage() {
  const [mounted, setMounted] = useState(false);
  const [siteData, setSiteData] = useState<SiteData>(DEFAULT_SITE_DATA);
  const [activeFormulaTab, setActiveFormulaTab] = useState("Trigonometry");
  const [toasts, setToasts] = useState<{ id: number; msg: string }[]>([]);

  useEffect(() => {
    setMounted(true);
    fetch("/api/site-data", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: SiteData | null) => {
        if (data) {
          setSiteData(data);
          const keys = Object.keys(data.formulas || {});
          if (keys.length > 0 && !data.formulas[activeFormulaTab]) {
            setActiveFormulaTab(keys[0]);
          }
        }
      })
      .catch(() => {});
  }, []);

  if (!mounted) {
    return <main className="min-h-screen bg-navy-950" />;
  }

  const showToast = (msg: string) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, msg }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2800);
  };

  const handleJumpToFormula = (unit: string) => {
    if (siteData.formulas[unit]) {
      setActiveFormulaTab(unit);
    }
    const el = document.getElementById("formulas");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="min-h-screen flex flex-col">
      <Navbar site={siteData.site} />
      <Hero site={siteData.site} />
      <LiveClasses
        sessions={siteData.liveSessions}
        youtubeUrl={siteData.site.youtubeUrl}
        handle={siteData.site.handle}
        onToast={showToast}
      />
      <ChapterTracker
        chapters={siteData.chapters}
        onJumpToFormula={handleJumpToFormula}
      />
      <FormulaVault
        formulas={siteData.formulas}
        activeTab={activeFormulaTab}
        onSelectTab={setActiveFormulaTab}
        onToast={showToast}
      />
      <PracticeQuiz
        questions={siteData.quizQuestions}
        youtubeUrl={siteData.site.youtubeUrl}
      />
      <DoubtBoard
        initialDoubts={siteData.doubts}
        onDoubtsChange={(doubts) => setSiteData((prev) => ({ ...prev, doubts }))}
        onToast={showToast}
      />
      <Footer site={siteData.site} />

      <div className="fixed bottom-5 right-5 z-50 space-y-2 pointer-events-none">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="pointer-events-auto bg-navy-900 text-white border border-amber-400/50 shadow-lg rounded-xl px-4 py-3 text-xs sm:text-sm font-semibold flex items-center gap-2"
          >
            <span className="w-2 h-2 rounded-full bg-amber-400 shrink-0" />
            <span>{t.msg}</span>
          </div>
        ))}
      </div>
    </main>
  );
}
