"use client";

import { useState } from "react";
import { Market } from "~~/types";

export function TradePanel({ market }: { market: Market }) {
  const [side, setSide] = useState<"Buy" | "Sell">("Buy");
  const [choice, setChoice] = useState<"Yes" | "No">("Yes");
  const [amount, setAmount] = useState<string>("");

  const totalPool = market.yesPool + market.noPool || 1;
  const yesPrice = Math.round((market.yesPool / totalPool) * 1000) / 10; // %
  const noPrice = 100 - yesPrice;

  const price = choice === "Yes" ? yesPrice : noPrice;

  return (
    <div className="card bg-base-100 shadow rounded-2xl">
      <div className="card-body gap-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">{side}</h3>
          <select className="select select-bordered select-sm" value={"Market"}>
            <option>Market</option>
          </select>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => setChoice("Yes")}
            className={`btn btn-lg ${choice === "Yes" ? "btn-success" : "btn-outline"}`}
          >
            Yes {yesPrice}%
          </button>
          <button
            onClick={() => setChoice("No")}
            className={`btn btn-lg ${choice === "No" ? "btn-error" : "btn-outline"}`}
          >
            No {noPrice}%
          </button>
        </div>

        <div>
          <label className="label">
            <span className="label-text">Amount (mock USDC)</span>
          </label>
          <div className="join w-full">
            <input
              value={amount}
              onChange={e => setAmount(e.target.value)}
              placeholder="0.0"
              className="input input-bordered join-item w-full"
            />
            <button className="btn join-item" onClick={() => setAmount("10")}>
              +$10
            </button>
            <button className="btn join-item" onClick={() => setAmount("50")}>
              +$50
            </button>
            <button className="btn join-item" onClick={() => setAmount("100")}>
              +$100
            </button>
          </div>
          <div className="mt-2 text-sm text-base-content/70">Balance: $6.12 (mock)</div>
        </div>

        <button className="btn btn-primary btn-block rounded-xl">
          {side} {choice}
        </button>

        <div className="divider my-0"></div>
        <div className="flex items-center justify-between text-sm">
          <span>Selected price</span>
          <span className="font-mono">{price}%</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span>Est. payout (mock)</span>
          <span className="font-mono">${amount || 0}</span>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2">
          <button className="btn btn-outline" onClick={() => setSide("Buy")}>
            Buy
          </button>
          <button className="btn btn-outline" onClick={() => setSide("Sell")}>
            Sell
          </button>
        </div>
      </div>
    </div>
  );
}
