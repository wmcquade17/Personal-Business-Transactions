import type { BankAccount, Transaction } from "./types";
import { sampleAccounts, sampleTransactions } from "./sampleData";

// ---------------------------------------------------------------------------
// Bank provider abstraction.
//
// Everything in the app talks to a `BankProvider`, never to a specific vendor.
// Today we ship `MockBankProvider` (no API keys, no network, safe to demo).
//
// When we're ready for real bank linking, implement `PlaidBankProvider`
// against this same interface and swap which one `getBankProvider()` returns —
// the UI doesn't change. The Plaid flow maps cleanly onto these methods:
//
//   linkToken()      -> POST /link/token/create   (then run Plaid Link on the client)
//   exchange(token)  -> POST /item/public_token/exchange
//   getAccounts()    -> POST /accounts/get
//   getTransactions()-> POST /transactions/sync
//
// Keeping this seam clean now is what makes "go further when we need to" cheap.
// ---------------------------------------------------------------------------

export interface BankProvider {
  /** Human label so the UI can show what it's connected to. */
  readonly name: string;
  /** Begin a (simulated) link session. Returns a token the client would use. */
  createLinkToken(): Promise<{ linkToken: string }>;
  /** Fetch linked accounts. */
  getAccounts(): Promise<BankAccount[]>;
  /** Fetch transactions across linked accounts. */
  getTransactions(): Promise<Transaction[]>;
}

class MockBankProvider implements BankProvider {
  readonly name = "Simulated Bank (demo data)";

  async createLinkToken() {
    // A real implementation calls the provider's link-token endpoint.
    return { linkToken: "link-sandbox-demo-token" };
  }

  async getAccounts() {
    return sampleAccounts;
  }

  async getTransactions() {
    return sampleTransactions;
  }
}

// Swap this single function to go live later, e.g.:
//   return process.env.PLAID_CLIENT_ID ? new PlaidBankProvider() : new MockBankProvider();
export function getBankProvider(): BankProvider {
  return new MockBankProvider();
}
