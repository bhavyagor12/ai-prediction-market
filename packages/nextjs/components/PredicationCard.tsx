"use client";

import React from "react";
import Link from "next/link";
import { Timer } from "~~/components/Timer";
import { Market } from "~~/types";

export function PredictionCard({ market }: { market: Market }) {
  const yesPct =
    market.yesPool + market.noPool === 0 ? 0 : Math.round((market.yesPool / (market.yesPool + market.noPool)) * 100);
  const noPct = 100 - yesPct;

  return (
    <div className="card bg-base-100 shadow-md hover:shadow-lg transition rounded-2xl">
      <div className="card-body gap-4">
        <div className="flex items-center gap-2">
          <span className="badge badge-outline">{market.category}</span>
          {market.status === "Open" && <span className="badge badge-success badge-outline">Open</span>}
          {market.status === "Closed" && <span className="badge badge-warning badge-outline">Closed</span>}
          {market.status === "Resolved" && <span className="badge badge-info badge-outline">Resolved</span>}
          {market.status === "Refundable" && <span className="badge badge-ghost">Refundable</span>}
        </div>

        <Link href={`/prediction/${market.id}`} className="text-lg font-semibold leading-snug hover:underline">
          {market.question}
        </Link>

        <div className="flex items-center justify-between text-sm text-base-content/70">
          {market.status === "Open" ? (
            <Timer target={market.closeTime} />
          ) : (
            <span>Closed {new Date(market.closeTime * 1000).toLocaleString()}</span>
          )}
          <span>{Intl.NumberFormat().format(market.yesPool + market.noPool)} staked</span>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span>YES {yesPct}%</span>
            <span>NO {noPct}%</span>
          </div>
          <div className="w-full h-2 bg-base-200 rounded-full overflow-hidden">
            <div className="h-full bg-primary" style={{ width: `${yesPct}%` }} />
          </div>
        </div>

        <div className="card-actions justify-between pt-2">
          <Link href={`/prediction/${market.id}`} className="btn btn-sm btn-outline rounded-xl">
            View
          </Link>
          {market.status === "Open" && (
            <div className="join">
              <button className="btn btn-sm btn-primary join-item rounded-l-xl">Agree</button>
              <button className="btn btn-sm btn-secondary join-item rounded-r-xl">Disagree</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
