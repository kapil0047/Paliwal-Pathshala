"use client";

import { useState } from "react";
import { RotateCcw, Trophy } from "lucide-react";
import {
  QUIZ_QUESTIONS,
  QuizQuestion,
  YOUTUBE_URL,
} from "@/data/paliwalData";

export default function PracticeQuiz({
  questions = QUIZ_QUESTIONS,
  youtubeUrl = YOUTUBE_URL,
}: {
  questions?: QuizQuestion[];
  youtubeUrl?: string;
}) {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);

  const reset = () => {
    setIndex(0);
    setScore(0);
    setSelected(null);
    setFinished(false);
  };

  if (questions.length === 0) {
    return null;
  }

  const safeIndex = Math.min(index, questions.length - 1);
  const q = questions[safeIndex];
  const answered = selected !== null;
  const progPct = Math.round(
    ((safeIndex + (answered ? 1 : 0)) / questions.length) * 100
  );

  const choose = (optIdx: number) => {
    if (answered) return;
    setSelected(optIdx);
    if (optIdx === q.answer) setScore((s) => s + 1);
  };

  const next = () => {
    if (safeIndex < questions.length - 1) {
      setIndex((i) => i + 1);
      setSelected(null);
    } else {
      setFinished(true);
    }
  };

  return (
    <section id="quiz" className="bg-navy-950 text-white py-14 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-amber-400">
              Exam-Oriented Practice
            </span>
            <h2 className="text-2xl sm:text-3xl font-black mt-1">
              Quick Class 10th Maths Quiz
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <span className="bg-white/10 border border-white/15 text-amber-300 text-xs font-bold px-3.5 py-1.5 rounded-full">
              Score: {score} / {questions.length}
            </span>
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white text-xs font-bold px-3.5 py-1.5 rounded-full transition"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Restart</span>
            </button>
          </div>
        </div>

        <div className="bg-navy-900 border border-white/15 rounded-3xl p-6 sm:p-8 shadow-xl">
          {finished ? (
            <div className="text-center py-4 space-y-4">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-amber-400/20 text-amber-400 mx-auto">
                <Trophy className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-black">
                Quiz Complete — {score} / {QUIZ_QUESTIONS.length} (
                {Math.round((score / QUIZ_QUESTIONS.length) * 100)}%)
              </h3>
              <p className="text-slate-300 text-sm max-w-md mx-auto">
                {score / QUIZ_QUESTIONS.length >= 0.8
                  ? "Awesome board readiness! Keep sharpening your speed in our YouTube Live sessions."
                  : "Great practice! Join the Paliwal Pathshala Live class to master these concepts & tricks."}
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={reset}
                  className="bg-amber-400 hover:bg-amber-300 text-navy-950 font-extrabold text-sm px-6 py-3 rounded-xl transition"
                >
                  Try Again
                </button>
                <a
                  href={youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/10 hover:bg-white/15 text-white font-bold text-sm px-6 py-3 rounded-xl transition"
                >
                  Watch Free Revision on YouTube
                </a>
              </div>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between text-xs font-bold text-slate-400 mb-3">
                <span>
                  Question {safeIndex + 1} of {questions.length}
                </span>
                <span className="text-amber-400">{q.topic}</span>
              </div>
              <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden mb-6">
                <div
                  className="h-full bg-amber-400 rounded-full transition-all duration-300"
                  style={{ width: `${progPct}%` }}
                />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white leading-snug mb-5">
                {q.q}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {q.options.map((opt, idx) => {
                  let cls =
                    "bg-white/5 hover:bg-white/10 border-white/15 text-white";
                  if (answered) {
                    if (idx === q.answer) {
                      cls =
                        "bg-emerald-500/20 border-emerald-400 text-emerald-200";
                    } else if (idx === selected) {
                      cls = "bg-red-500/20 border-red-400 text-red-200";
                    } else {
                      cls = "bg-white/5 border-white/10 text-slate-400";
                    }
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={answered}
                      onClick={() => choose(idx)}
                      className={`text-left px-4 py-3.5 rounded-xl border font-semibold text-sm transition ${cls}`}
                    >
                      <span className="inline-block w-6 font-extrabold text-amber-400">
                        {String.fromCharCode(65 + idx)}.
                      </span>{" "}
                      {opt}
                    </button>
                  );
                })}
              </div>

              {answered && (
                <div className="mt-5 p-4 rounded-2xl bg-white/5 border border-amber-400/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="text-xs sm:text-sm text-slate-200">
                    <span className="font-extrabold text-amber-400">
                      Smart Trick:{" "}
                    </span>
                    {q.trick}
                  </div>
                  <button
                    type="button"
                    onClick={next}
                    className="shrink-0 bg-amber-400 hover:bg-amber-300 text-navy-950 font-extrabold text-sm px-5 py-2.5 rounded-xl transition"
                  >
                    {safeIndex < questions.length - 1
                      ? "Next Question"
                      : "See Result"}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
