import { Market } from "~~/types";

const now = Math.floor(Date.now() / 1000);

export const markets: Market[] = [
  {
    id: "0xMockA",
    question: "Will a self-sustaining Mars habitat exist by 2090?",
    category: "Space",
    token: "0xUSDC",
    closeTime: now + 60 * 60 * 24 * 2 + 3600, // ~2 days 1h
    yesPool: 128_500,
    noPool: 97_200,
    status: "Open",
    finalVerdict: "Unset",
    resolvers: ["0xR1", "0xR2", "0xR3"],
  },
  {
    id: "0xMockB",
    question: "Will open-source AGI outperform proprietary systems by 2080?",
    category: "Tech",
    token: "0xUSDC",
    closeTime: now - 60 * 60 * 3, // already closed
    yesPool: 300_000,
    noPool: 255_000,
    status: "Closed",
    finalVerdict: "Unset",
    resolvers: ["0xR1", "0xR2", "0xR3"],
  },
  {
    id: "0xMockC",
    question: "Will global DID standards become law in 2050?",
    category: "Society",
    token: "0xUSDC",
    closeTime: now - 60 * 60 * 24 * 10,
    yesPool: 520_000,
    noPool: 480_000,
    status: "Resolved",
    finalVerdict: "Yes",
    resolvers: ["0xR1", "0xR2", "0xR3"],
  },
];

export const priceHistoryById: Record<string, { t: number; yes: number; no: number }[]> = {
  "0xMockA": generateHistory(14, 0.56),
  "0xMockB": generateHistory(30, 0.52),
  "0xMockC": generateHistory(45, 0.51),
};

function generateHistory(days: number, startYesProb: number) {
  const arr: { t: number; yes: number; no: number }[] = [];
  const start = Math.floor(Date.now() / 1000) - days * 86400;
  let p = startYesProb;
  for (let i = 0; i <= days; i++) {
    // random walk for mock
    const jitter = (Math.random() - 0.5) * 0.04; // ±2%
    p = Math.min(0.95, Math.max(0.05, p + jitter));
    const t = start + i * 86400;
    const yes = Math.round(p * 1000) / 10;
    const no = Math.round((1 - p) * 1000) / 10;
    arr.push({ t, yes, no });
  }
  return arr;
}
