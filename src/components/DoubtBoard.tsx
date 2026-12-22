"use client";

import { FormEvent, useEffect, useState } from "react";
import { Send, ThumbsUp } from "lucide-react";
import { INITIAL_DOUBTS, StudentDoubt } from "@/data/paliwalData";

interface DoubtBoardProps {
  initialDoubts?: StudentDoubt[];
  onDoubtsChange?: (doubts: StudentDoubt[]) => void;
  onToast: (msg: string) => void;
}

const DOUBT_CHAPTERS = [
  "Trigonometry",
  "Coordinate Geometry",
  "Quadratic Equations",
  "Arithmetic Progressions",
  "Triangles & Circles",
  "Surface Areas & Volumes",
  "Statistics & Probability",
];

export default function DoubtBoard({
  initialDoubts = INITIAL_DOUBTS,
  onDoubtsChange,
  onToast,
}: DoubtBoardProps) {
  const [doubts, setDoubts] = useState<StudentDoubt[]>(initialDoubts);
  const [votedIds, setVotedIds] = useState<Record<number, boolean>>({});
  const [name, setName] = useState("");
  const [chapter, setChapter] = useState("Trigonometry");
  const [text, setText] = useState("");

  useEffect(() => {
    setDoubts(initialDoubts);
  }, [initialDoubts]);

  useEffect(() => {
    try {
      const savedVotes = localStorage.getItem("pp_voted_doubts");
      if (savedVotes) setVotedIds(JSON.parse(savedVotes));
    } catch {}
  }, []);

  const updateDoubts = (next: StudentDoubt[]) => {
    setDoubts(next);
    onDoubtsChange?.(next);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !text.trim()) return;
    const trimmedName = name.trim();
    const trimmedText = text.trim();
    setName("");
    setText("");

    try {
      const res = await fetch("/api/site-data", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "add_doubt",
          name: trimmedName,
          chapter,
          text: trimmedText,
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as {
          doubt: StudentDoubt;
          doubts: StudentDoubt[];
        };
        updateDoubts(data.doubts);
        const nextVotes = { ...votedIds, [data.doubt.id]: true };
        setVotedIds(nextVotes);
        try {
          localStorage.setItem("pp_voted_doubts", JSON.stringify(nextVotes));
        } catch {}
        onToast("Doubt added to the Live Class queue!");
        return;
      }
    } catch {}

    const fallbackItem: StudentDoubt = {
      id: Date.now(),
      name: trimmedName,
      chapter,
      text: trimmedText,
      votes: 1,
      voted: true,
    };
    updateDoubts([fallbackItem, ...doubts]);
    onToast("Doubt added to the Live Class queue!");
  };

  const toggleVote = async (id: number) => {
    const currentlyVoted = !!votedIds[id];
    const delta = currentlyVoted ? -1 : 1;
    const nextVotes = { ...votedIds, [id]: !currentlyVoted };
    setVotedIds(nextVotes);
    try {
      localStorage.setItem("pp_voted_doubts", JSON.stringify(nextVotes));
    } catch {}

    const optimistic = doubts.map((d) =>
      d.id === id ? { ...d, votes: Math.max(0, d.votes + delta) } : d
    );
    updateDoubts(optimistic);

    try {
      const res = await fetch("/api/site-data", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "toggle_vote", id, delta }),
      });
      if (res.ok) {
        const data = (await res.json()) as { doubts: StudentDoubt[] };
        updateDoubts(data.doubts);
      }
    } catch {}
  };

  return (
    <section
      id="doubts"
      className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <span className="text-xs font-extrabold uppercase tracking-wider text-amber-600">
            Live Doubt Solving
          </span>
          <h2 className="text-2xl font-black text-navy-900 mt-1">
            Ask a Maths Doubt
          </h2>
          <p className="text-slate-600 text-sm mt-1.5">
            Drop your question below so it gets added to the student doubt queue
            for the upcoming YouTube Live session.
          </p>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label
                htmlFor="studentName"
                className="block text-xs font-bold text-slate-700 mb-1"
              >
                Your Name
              </label>
              <input
                id="studentName"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Aarav Sharma"
                className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
            </div>

            <div>
              <label
                htmlFor="doubtChapter"
                className="block text-xs font-bold text-slate-700 mb-1"
              >
                Chapter
              </label>
              <select
                id="doubtChapter"
                value={chapter}
                onChange={(e) => setChapter(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400"
              >
                {DOUBT_CHAPTERS.map((ch) => (
                  <option key={ch} value={ch}>
                    {ch}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="doubtText"
                className="block text-xs font-bold text-slate-700 mb-1"
              >
                Your Question / Doubt
              </label>
              <textarea
                id="doubtText"
                rows={3}
                required
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Write the formula, question, or step where you're stuck..."
                className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 bg-navy-900 hover:bg-navy-800 text-white font-bold text-sm px-5 py-3 rounded-xl transition"
            >
              <Send className="w-4 h-4 text-amber-400" />
              <span>Submit Doubt for Live Class</span>
            </button>
          </form>
        </div>

        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-extrabold text-navy-900">
              Student Doubt Queue
            </h3>
            <span className="text-xs font-bold bg-amber-100 text-amber-800 px-3 py-1 rounded-full">
              {doubts.length} {doubts.length === 1 ? "Doubt" : "Doubts"}
            </span>
          </div>

          <div className="space-y-3">
            {doubts.map((d) => (
              <div
                key={d.id}
                className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm flex items-start justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-sm text-navy-900">
                      {d.name}
                    </span>
                    <span className="text-[11px] font-bold bg-navy-900/5 text-navy-800 px-2.5 py-0.5 rounded-full">
                      {d.chapter}
                    </span>
                    {d.resolved && (
                      <span className="text-[11px] font-bold bg-emerald-50 text-emerald-700 px-2.5 py-0.5 rounded-full">
                        Answered
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {d.text}
                  </p>
                  {d.reply && (
                    <div className="mt-2 bg-amber-50/80 border border-amber-200 rounded-xl px-3 py-2 text-xs text-navy-900">
                      <span className="font-extrabold text-amber-700">
                        Sir&apos;s Reply:{" "}
                      </span>
                      {d.reply}
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => toggleVote(d.id)}
                  className={`shrink-0 inline-flex flex-col items-center justify-center min-w-[56px] px-2.5 py-2 rounded-xl border text-xs font-bold transition ${
                    votedIds[d.id]
                      ? "bg-amber-50 border-amber-400 text-amber-700"
                      : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  <ThumbsUp className="w-3.5 h-3.5 mb-0.5" />
                  <span>{d.votes}</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
