import type { Transaction, TaggingSummary } from "./types";

/** Roll a list of transactions up into the numbers the dashboard shows. */
export function summarize(transactions: Transaction[]): TaggingSummary {
  let tagged = 0;
  let business = 0;
  let personal = 0;
  let businessSpend = 0;
  let personalSpend = 0;
  let potentialDeductions = 0;

  for (const tx of transactions) {
    if (tx.category !== "untagged") tagged += 1;

    if (tx.category === "business") {
      business += 1;
      if (tx.amount < 0) {
        businessSpend += Math.abs(tx.amount);
        if (tx.potentiallyDeductible) {
          potentialDeductions += Math.abs(tx.amount);
        }
      }
    }

    if (tx.category === "personal") {
      personal += 1;
      if (tx.amount < 0) personalSpend += Math.abs(tx.amount);
    }
  }

  return {
    total: transactions.length,
    tagged,
    business,
    personal,
    businessSpend,
    personalSpend,
    potentialDeductions,
  };
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

export function formatDate(iso: string): string {
  // Parse as local date to avoid timezone drift on date-only strings.
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}
