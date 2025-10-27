import React from "react";
import { PriceChart } from "~~/components/PriceChart";
import { TradePanel } from "~~/components/TradePanel";
import { markets, priceHistoryById } from "~~/lib/mock";
import { Market } from "~~/types";

export default async function PredictionDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const market: Market | undefined = markets.find(m => m.id === id);
  if (!market) {
    return (
      <main className="mx-auto max-w-7xl px-4 py-6">
        <div className="text-center text-base-content/60 py-16">Prediction not found.</div>
      </main>
    );
  }
  const history = priceHistoryById[market.id] ?? [];

  return (
    <main className="mx-auto max-w-7xl px-4 py-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
      <section className="lg:col-span-2 space-y-4">
        <header className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="badge badge-outline">{market.category}</span>
            <span className="badge badge-ghost">{market.status}</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold leading-tight">{market.question}</h1>
          <p className="text-base-content/70 text-sm md:text-base">
            A futurist market judged by AI. Humans vote for 48–72 hours; three independent AI resolvers submit signed
            verdicts afterwards. Winners split the opposing pool.
          </p>
        </header>

        <div className="card bg-base-100 shadow rounded-2xl">
          <div className="card-body">
            <div className="flex items-center justify-between text-sm text-base-content/70 pb-2">
              <div className="breadcrumbs text-sm">
                <ul>
                  <li>Volume: {Intl.NumberFormat().format(market.yesPool + market.noPool)}</li>
                  <li>Closes: {new Date(market.closeTime * 1000).toLocaleString()}</li>
                </ul>
              </div>
              <div className="flex gap-4 text-xs">
                <span>YES: {Math.round((market.yesPool / (market.yesPool + market.noPool || 1)) * 100)}%</span>
                <span>NO: {Math.round((market.noPool / (market.yesPool + market.noPool || 1)) * 100)}%</span>
              </div>
            </div>
            <PriceChart data={history} />
          </div>
        </div>

        <div className="card bg-base-100 shadow rounded-2xl">
          <div className="card-body space-y-3">
            <h2 className="text-lg font-semibold">About this prediction</h2>
            <p className="text-base-content/70 text-sm md:text-base">
              This page mocks live data to showcase the intended UX: a dual-line chart for YES/NO price over time, a
              trade panel on the right, and status badges. Once contracts are ready, replace mocks with on-chain reads
              and indexer feeds.
            </p>
          </div>
        </div>
      </section>

      <aside className="lg:col-span-1">
        <TradePanel market={market} />
      </aside>
    </main>
  );
}
