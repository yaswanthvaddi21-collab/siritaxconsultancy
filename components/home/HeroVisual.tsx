"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Clock, FileText, TrendingUp } from "lucide-react";

const rows = [
  { label: "GST Return — March", status: "Filed", icon: CheckCircle2, tone: "text-emerald-400" },
  { label: "TDS Q4 (26Q)", status: "Filed", icon: CheckCircle2, tone: "text-emerald-400" },
  { label: "Income Tax Return", status: "In review", icon: Clock, tone: "text-amber-400" },
  { label: "ROC Annual Filing", status: "Scheduled", icon: Clock, tone: "text-royal-300" },
];

/**
 * Decorative "compliance dashboard" mock used in the hero to convey the
 * product-grade, SaaS feel. Purely presentational.
 */
export function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-md" aria-hidden>
      {/* Ambient glow behind the card */}
      <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-tr from-royal-600/30 via-royal-500/10 to-accent-500/20 blur-2xl" />

      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="relative glass-strong edge-highlight rounded-4xl p-6 shadow-card"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-widest text-foreground-subtle">
              Compliance
            </p>
            <p className="text-lg font-semibold text-white">Your dashboard</p>
          </div>
          <span className="flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            All on track
          </span>
        </div>

        <div className="mt-6 space-y-2.5">
          {rows.map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between rounded-2xl border border-white/5 bg-white/[0.03] px-4 py-3"
            >
              <span className="flex items-center gap-3 text-sm text-foreground-muted">
                <FileText size={16} className="text-royal-300" />
                {row.label}
              </span>
              <span className={`flex items-center gap-1.5 text-xs font-medium ${row.tone}`}>
                <row.icon size={14} />
                {row.status}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between rounded-2xl bg-gradient-to-r from-royal-600/30 to-royal-500/10 px-4 py-4">
          <div>
            <p className="text-xs text-foreground-subtle">Tax saved this year</p>
            <p className="text-xl font-semibold text-white">₹1,84,500</p>
          </div>
          <span className="flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-1 text-xs font-medium text-emerald-300">
            <TrendingUp size={14} />
            +18%
          </span>
        </div>
      </motion.div>

      {/* Floating mini badge */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="absolute -bottom-5 -left-4 flex items-center gap-2 rounded-2xl border border-white/10 bg-ink-700/80 px-4 py-3 shadow-card backdrop-blur-xl"
      >
        <span className="grid h-8 w-8 place-items-center rounded-full bg-emerald-500/20 text-emerald-400">
          <CheckCircle2 size={18} />
        </span>
        <div className="leading-tight">
          <p className="text-xs font-medium text-white">GSTIN issued</p>
          <p className="text-[0.7rem] text-foreground-subtle">in 4 days</p>
        </div>
      </motion.div>
    </div>
  );
}
