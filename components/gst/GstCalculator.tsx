"use client";

import { motion } from "framer-motion";
import { ArrowRight, Building2, MapPin } from "lucide-react";
import { useMemo, useState } from "react";
import {
  calculateGst,
  formatCurrencyPrecise,
  GST_RATES,
  type GstMode,
  type SupplyType,
} from "@/lib/utils";
import { cn } from "@/lib/utils";
import { Button, Card, InputField } from "@/components/ui";

type Segment<T extends string> = { value: T; label: string; hint?: string };

const modeOptions: Segment<GstMode>[] = [
  { value: "exclusive", label: "Add GST", hint: "Amount excludes GST" },
  { value: "inclusive", label: "Remove GST", hint: "Amount includes GST" },
];

const supplyOptions: (Segment<SupplyType> & { icon: typeof MapPin })[] = [
  { value: "intra", label: "Intra-state", hint: "CGST + SGST", icon: MapPin },
  { value: "inter", label: "Inter-state", hint: "IGST", icon: Building2 },
];

/** Interactive, validated GST calculator. */
export function GstCalculator() {
  const [amountInput, setAmountInput] = useState("10000");
  const [rate, setRate] = useState<number>(18);
  const [mode, setMode] = useState<GstMode>("exclusive");
  const [supplyType, setSupplyType] = useState<SupplyType>("intra");

  const amount = Number.parseFloat(amountInput);
  const isTouched = amountInput.trim().length > 0;
  const error =
    isTouched && (!Number.isFinite(amount) || amount <= 0)
      ? "Enter an amount greater than zero"
      : undefined;

  const result = useMemo(
    () =>
      calculateGst({
        amount: Number.isFinite(amount) ? amount : 0,
        rate,
        mode,
        supplyType,
      }),
    [amount, rate, mode, supplyType],
  );

  const breakdown =
    supplyType === "intra"
      ? [
          { label: `CGST (${rate / 2}%)`, value: result.cgst },
          { label: `SGST (${rate / 2}%)`, value: result.sgst },
        ]
      : [{ label: `IGST (${rate}%)`, value: result.igst }];

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:gap-8">
      {/* Inputs */}
      <Card highlight className="p-6 sm:p-8">
        <div className="flex flex-col gap-6">
          <InputField
            id="gst-amount"
            label="Amount (₹)"
            type="number"
            inputMode="decimal"
            min={0}
            step="0.01"
            value={amountInput}
            onChange={(e) => setAmountInput(e.target.value)}
            placeholder="Enter amount"
            error={error}
            required
          />

          {/* Mode segmented control */}
          <Segmented
            legend="Calculation type"
            options={modeOptions}
            value={mode}
            onChange={setMode}
          />

          {/* Rate selector */}
          <fieldset>
            <legend className="mb-2 text-sm font-medium text-foreground">GST rate</legend>
            <div className="grid grid-cols-5 gap-2">
              {GST_RATES.map((r) => (
                <button
                  key={r}
                  type="button"
                  aria-pressed={rate === r}
                  onClick={() => setRate(r)}
                  className={cn(
                    "rounded-xl border py-2.5 text-sm font-medium transition-all duration-200",
                    rate === r
                      ? "border-royal-400/50 bg-royal-500/15 text-white"
                      : "border-white/10 bg-white/[0.02] text-foreground-muted hover:border-white/20 hover:text-white",
                  )}
                >
                  {r}%
                </button>
              ))}
            </div>
          </fieldset>

          {/* Supply type */}
          <Segmented
            legend="Supply type"
            options={supplyOptions}
            value={supplyType}
            onChange={setSupplyType}
          />
        </div>
      </Card>

      {/* Results */}
      <Card highlight className="relative overflow-hidden p-6 sm:p-8">
        <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-royal-600/20 blur-3xl" />

        <p className="text-sm font-medium text-foreground-subtle">Result</p>

        <div className="mt-4 space-y-3">
          <ResultRow label="Base amount" value={formatCurrencyPrecise(result.baseAmount)} />
          {breakdown.map((row) => (
            <ResultRow key={row.label} label={row.label} value={formatCurrencyPrecise(row.value)} muted />
          ))}
          <ResultRow
            label="Total GST"
            value={formatCurrencyPrecise(result.gstAmount)}
            accent
          />
        </div>

        <motion.div
          key={result.totalAmount}
          initial={{ opacity: 0.6, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mt-6 rounded-2xl bg-gradient-to-r from-royal-600/30 to-royal-500/10 p-5"
        >
          <p className="text-sm text-foreground-muted">
            {mode === "inclusive" ? "Total (inclusive of GST)" : "Total payable"}
          </p>
          <p className="mt-1 text-3xl font-semibold text-white">
            {formatCurrencyPrecise(result.totalAmount)}
          </p>
        </motion.div>

        <p className="mt-5 text-xs text-foreground-subtle">
          For a personalised GST assessment or filing, our experts are one call
          away.
        </p>
        <Button
          href="/contact"
          variant="secondary"
          size="sm"
          className="mt-4"
          trailingIcon={<ArrowRight size={16} aria-hidden />}
        >
          Get GST help
        </Button>
      </Card>
    </div>
  );
}

/* ── Local sub-components ─────────────────────────────────────────────── */

interface SegmentedProps<T extends string> {
  legend: string;
  options: Segment<T>[];
  value: T;
  onChange: (value: T) => void;
}

function Segmented<T extends string>({ legend, options, value, onChange }: SegmentedProps<T>) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-medium text-foreground">{legend}</legend>
      <div className="grid grid-cols-2 gap-2">
        {options.map((option) => {
          const isActive = value === option.value;
          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={isActive}
              onClick={() => onChange(option.value)}
              className={cn(
                "flex flex-col items-start rounded-xl border px-4 py-2.5 text-left transition-all duration-200",
                isActive
                  ? "border-royal-400/50 bg-royal-500/15"
                  : "border-white/10 bg-white/[0.02] hover:border-white/20",
              )}
            >
              <span
                className={cn(
                  "text-sm font-medium",
                  isActive ? "text-white" : "text-foreground-muted",
                )}
              >
                {option.label}
              </span>
              {option.hint ? (
                <span className="text-xs text-foreground-subtle">{option.hint}</span>
              ) : null}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

function ResultRow({
  label,
  value,
  muted,
  accent,
}: {
  label: string;
  value: string;
  muted?: boolean;
  accent?: boolean;
}) {
  return (
    <div className="flex items-center justify-between border-b border-white/5 pb-3">
      <span className={cn("text-sm", muted ? "text-foreground-subtle" : "text-foreground-muted")}>
        {label}
      </span>
      <span
        className={cn(
          "text-sm font-semibold tabular-nums",
          accent ? "text-royal-200" : "text-white",
        )}
      >
        {value}
      </span>
    </div>
  );
}
