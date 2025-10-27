"use client";

import { useState } from "react";
import type { NextPage } from "next";
import { FiltersBar } from "~~/components/FiltersBar";
import { PredictionCard } from "~~/components/PredicationCard";
import { markets } from "~~/lib/mock";

const Home: NextPage = () => {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string | null>(null);
  const [status, setStatus] = useState<"Open" | "Closed" | "Resolved" | "Refundable" | null>(null);

  const filtered = markets.filter(m => {
    const matchQ = !query || m.question.toLowerCase().includes(query.toLowerCase());
    const matchC = !category || m.category === category;
    const matchS = !status || m.status === status;
    return matchQ && matchC && matchS;
  });
  return (
    <main className="mx-auto max-w-6xl px-4 py-8 space-y-6">
      <FiltersBar
        query={query}
        onQueryChange={setQuery}
        category={category}
        onCategoryChange={setCategory}
        status={status}
        onStatusChange={setStatus}
      />

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map(m => (
          <PredictionCard key={m.id} market={m} />
        ))}
      </section>

      {filtered.length === 0 && (
        <div className="text-center text-base-content/60 py-16">No predictions match your filters.</div>
      )}
    </main>
  );
};

export default Home;
