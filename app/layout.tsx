import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tandem — keep business & personal money separate",
  description:
    "Tandem helps new business owners separate personal and business finances, tag transactions, and stay ready for tax time — step by step.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <header className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
            <Link href="/" className="flex items-center gap-2 font-semibold">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-500 text-white">
                T
              </span>
              <span className="text-lg">Tandem</span>
            </Link>
            <nav className="flex items-center gap-1 text-sm">
              <Link
                href="/onboarding"
                className="rounded-lg px-3 py-2 text-slate-600 hover:bg-slate-100"
              >
                Get started
              </Link>
              <Link
                href="/dashboard"
                className="rounded-lg bg-brand-500 px-3 py-2 font-medium text-white hover:bg-brand-600"
              >
                Open demo
              </Link>
            </nav>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="border-t border-slate-200 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-6 text-sm text-slate-500">
            <p>
              Tandem is an early demo. It uses simulated bank data and does not
              provide tax, legal, or financial advice.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
