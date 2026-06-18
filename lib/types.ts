// Core domain types for Tandem.
// Kept intentionally small so they can be reused by both the simulated
// data layer and a future real integration (Plaid, bank feeds, etc.).

export type TxCategory = "business" | "personal" | "untagged";

export interface BankAccount {
  id: string;
  institution: string;
  name: string;
  /** Last 4 digits, for display only. */
  mask: string;
  type: "checking" | "savings" | "credit";
  /** Current balance in dollars. */
  balance: number;
}

export interface Transaction {
  id: string;
  accountId: string;
  /** ISO date string (YYYY-MM-DD). */
  date: string;
  merchant: string;
  description: string;
  /** Negative = money out (expense), positive = money in (income). */
  amount: number;
  category: TxCategory;
  /**
   * What Tandem *thinks* this should be, based on the merchant.
   * Used to pre-fill suggestions during onboarding so the user isn't
   * staring at a blank slate. The user always has the final say.
   */
  suggested: TxCategory;
  /** Whether a business-tagged expense is likely tax-deductible. */
  potentiallyDeductible: boolean;
  /** Short, plain-English reason for the deduction hint. */
  deductionHint?: string;
}

export interface TaggingSummary {
  total: number;
  tagged: number;
  business: number;
  personal: number;
  businessSpend: number;
  personalSpend: number;
  potentialDeductions: number;
}
