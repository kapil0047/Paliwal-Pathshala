"use client";

import { Copy } from "lucide-react";
import { FORMULAS, FormulaItem } from "@/data/paliwalData";

interface FormulaVaultProps {
  formulas?: Record<string, FormulaItem[]>;
  activeTab: string;
  onSelectTab: (tab: string) => void;
  onToast: (msg: string) => void;
}

export default function FormulaVault({
  formulas = FORMULAS,
  activeTab,
  onSelectTab,
  onToast,
}: FormulaVaultProps) {
  const tabKeys = Object.keys(formulas);
  const list = formulas[activeTab] || [];

  const copyFormula = (text: string) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => onToast("Formula copied!"))
        .catch(() => onToast("Could not copy automatically."));
    }
  };

  return (
    <section
      id="formulas"
      className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16"
    >
      <div className="mb-7">
        <span className="text-xs font-extrabold uppercase tracking-wider text-amber-600">
          Quick Revision Sheet
        </span>
        <h2 className="text-2xl sm:text-3xl font-black text-navy-900 mt-1">
          Class 10th Formula Vault
        </h2>
        <p className="text-slate-600 text-sm mt-1">
          Switch topics and copy key board-exam formulas with one click.
        </p>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {tabKeys.map((tab) => {
          const active = tab === activeTab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => onSelectTab(tab)}
              className={`text-xs sm:text-sm font-bold px-4 py-2 rounded-xl transition ${
                active
                  ? "bg-amber-400 text-navy-950"
                  : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-100"
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {list.map((f) => (
          <div
            key={f.name}
            className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <div className="text-xs font-bold uppercase tracking-wide text-amber-600">
                  {f.name}
                </div>
                <button
                  type="button"
                  onClick={() => copyFormula(`${f.name}: ${f.expr}`)}
                  aria-label="Copy formula"
                  className="text-slate-400 hover:text-navy-900 p-1 rounded-lg hover:bg-slate-100 transition"
                >
                  <Copy className="w-4 h-4" />
                </button>
              </div>
              <div className="mt-2.5 bg-navy-950 text-amber-300 font-mono text-sm sm:text-base font-bold px-3.5 py-3 rounded-xl overflow-x-auto">
                {f.expr}
              </div>
            </div>
            <p className="text-xs text-slate-600 mt-3 leading-relaxed">
              {f.note}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
