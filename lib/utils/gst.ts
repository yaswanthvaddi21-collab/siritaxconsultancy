/**
 * Pure GST calculation logic (India).
 *
 * Kept framework-free and side-effect-free so it is trivially unit-testable and
 * reusable across the calculator UI and any future API.
 */

/** Standard GST rate slabs applicable in India. */
export const GST_RATES = [0, 5, 12, 18, 28] as const;
export type GstRate = (typeof GST_RATES)[number];

/** Whether GST is being added to, or extracted from, the entered amount. */
export type GstMode = "exclusive" | "inclusive";

/** Whether the supply is within the same state (CGST+SGST) or across (IGST). */
export type SupplyType = "intra" | "inter";

export interface GstInput {
  /** The amount entered by the user (rupees). */
  readonly amount: number;
  /** The applicable GST rate as a percentage (e.g. 18). */
  readonly rate: number;
  /**
   * `exclusive`: amount is the base value, GST is added on top.
   * `inclusive`: amount already includes GST, base is extracted.
   */
  readonly mode: GstMode;
  /** Intra-state splits into CGST + SGST; inter-state is a single IGST. */
  readonly supplyType: SupplyType;
}

export interface GstResult {
  readonly baseAmount: number;
  readonly gstAmount: number;
  readonly totalAmount: number;
  readonly cgst: number;
  readonly sgst: number;
  readonly igst: number;
  readonly rate: number;
}

const round2 = (n: number): number => Math.round((n + Number.EPSILON) * 100) / 100;

/**
 * Compute a full GST breakdown for the given input.
 * Returns a zeroed result for non-finite / negative amounts.
 */
export function calculateGst({ amount, rate, mode, supplyType }: GstInput): GstResult {
  const safeAmount = Number.isFinite(amount) && amount > 0 ? amount : 0;
  const safeRate = Number.isFinite(rate) && rate >= 0 ? rate : 0;

  let baseAmount: number;
  let gstAmount: number;

  if (mode === "inclusive") {
    // Extract base from a GST-inclusive figure.
    baseAmount = safeAmount / (1 + safeRate / 100);
    gstAmount = safeAmount - baseAmount;
  } else {
    // Add GST on top of a base figure.
    baseAmount = safeAmount;
    gstAmount = (safeAmount * safeRate) / 100;
  }

  const totalAmount = baseAmount + gstAmount;

  // Intra-state supply splits the GST evenly into CGST and SGST.
  const half = gstAmount / 2;
  const cgst = supplyType === "intra" ? half : 0;
  const sgst = supplyType === "intra" ? half : 0;
  const igst = supplyType === "inter" ? gstAmount : 0;

  return {
    baseAmount: round2(baseAmount),
    gstAmount: round2(gstAmount),
    totalAmount: round2(totalAmount),
    cgst: round2(cgst),
    sgst: round2(sgst),
    igst: round2(igst),
    rate: safeRate,
  };
}
