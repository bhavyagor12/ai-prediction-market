export type Verdict = "Unset" | "Yes" | "No" | "Refunded";

export type Market = {
  id: string; // address-like string for mock
  question: string;
  category: "Tech" | "Science" | "Society" | "Space";
  token: string; // USDC address (mock)
  closeTime: number; // unix seconds
  yesPool: number;
  noPool: number;
  status: "Open" | "Closed" | "Resolved" | "Refundable";
  finalVerdict: Verdict;
  resolvers: [string, string, string];
};
