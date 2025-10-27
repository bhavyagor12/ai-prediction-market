"use client";

import React from "react";

const CATEGORIES = ["Tech", "Science", "Society", "Space"] as const;
const STATUSES = ["Open", "Closed", "Resolved", "Refundable"] as const;

export function FiltersBar(props: {
  query: string;
  onQueryChange: (v: string) => void;
  category: string | null;
  onCategoryChange: (v: string | null) => void;
  status: "Open" | "Closed" | "Resolved" | "Refundable" | null;
  onStatusChange: (v: "Open" | "Closed" | "Resolved" | "Refundable" | null) => void;
}) {
  return (
    <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <div className="flex-1">
        <input
          type="text"
          className="input input-bordered w-[90%]"
          placeholder="Search predictions..."
          value={props.query}
          onChange={e => props.onQueryChange(e.target.value)}
        />
      </div>
      <div className="flex flex-1 gap-2">
        <select
          className="select select-bordered"
          value={props.category ?? ""}
          onChange={e => props.onCategoryChange(e.target.value || null)}
        >
          <option value="">All Categories</option>
          {CATEGORIES.map(c => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <select
          className="select select-bordered"
          value={props.status ?? ""}
          onChange={e => props.onStatusChange((e.target.value || null) as any)}
        >
          <option value="">Any Status</option>
          {STATUSES.map(s => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
