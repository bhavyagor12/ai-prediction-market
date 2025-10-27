"use client";

import React from "react";

function useCountdown(targetUnix: number) {
  const [ms, setMs] = React.useState<number>(() => Math.max(0, targetUnix * 1000 - Date.now()));
  React.useEffect(() => {
    const id = setInterval(() => setMs(Math.max(0, targetUnix * 1000 - Date.now())), 1000);
    return () => clearInterval(id);
  }, [targetUnix]);
  const sec = Math.floor(ms / 1000);
  const d = Math.floor(sec / 86400);
  const h = Math.floor((sec % 86400) / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  return { d, h, m, s, done: ms === 0 };
}

export function Timer({ target }: { target: number }) {
  const { d, h, m, s, done } = useCountdown(target);
  return <span className="font-mono">{done ? "Closed" : `${d}d ${h}h ${m}m ${s}s`}</span>;
}
