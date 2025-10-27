"use client";

import React from "react";
import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export type PricePoint = { t: number; yes: number; no: number };

export function PriceChart({ data }: { data: PricePoint[] }) {
  return (
    <div className="w-full h-72 md:h-96">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="t" tickFormatter={v => new Date(v * 1000).toLocaleDateString()} />
          <YAxis domain={[0, 100]} tickFormatter={v => `${v}%`} />
          <Tooltip
            formatter={(val: number) => `${val.toFixed(1)}%`}
            labelFormatter={v => new Date(Number(v) * 1000).toLocaleString()}
          />
          <Legend />
          <Line type="monotone" dataKey="yes" strokeWidth={2} dot={false} name="Yes" />
          <Line type="monotone" dataKey="no" strokeWidth={2} dot={false} name="No" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
