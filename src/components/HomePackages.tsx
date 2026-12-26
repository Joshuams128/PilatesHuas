"use client";

import Link from "next/link";
import { usePricingPhase } from "@/lib/launch";

type Card = { name: string; sub: string; badge?: string; classes: string; classLabel: string; price: string; priceSub: string; note?: string };

// Shown until 12:00 AM Jan 1, 2027.
const cards2026: Card[] = [
  { name: "Haus 4 Monthly", sub: "Monthly", classes: "4", classLabel: "classes per billing month", price: "$139", priceSub: "per month" },
  { name: "Haus 8 Monthly", sub: "Monthly", classes: "8", classLabel: "classes per billing month", price: "$239", priceSub: "per month" },
  { name: "Haus Unlimited Monthly", sub: "Monthly", classes: "∞", classLabel: "1 class per day", price: "$339", priceSub: "per month" },
];

// Shown from 12:00 AM Jan 1, 2027.
const cards2027: Card[] = [
  { name: "Haus 4", sub: "Monthly", classes: "4", classLabel: "classes per billing month", price: "$130", priceSub: "per month" },
  { name: "Haus 8", sub: "Monthly", classes: "8", classLabel: "classes per billing month", price: "$225", priceSub: "per month" },
  { name: "Haus Unlimited", sub: "Monthly", classes: "∞", classLabel: "1 class per day", price: "$279", priceSub: "per month" },
];

export default function HomePackages() {
  const phase = usePricingPhase();
  const live = phase !== null;
  const cards = phase?.newYear ? cards2027 : cards2026;
  return (
    <>
      <p className="font-heading text-lg text-center italic text-[#A48D78] mb-12">
        Memberships to match where you are right now.
      </p>
      <div className={`grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto ${live ? "" : "invisible"}`}>
        {cards.map((m) => (
          <div key={m.name} className="bg-white rounded-2xl overflow-hidden border-2 border-[#82614A] flex flex-col hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <div className="px-6 py-5 bg-[#82614A]">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-heading text-xl text-white leading-tight">{m.name}</p>
                  <p className="font-heading text-xs text-white/75 mt-0.5">{m.sub}</p>
                </div>
                {m.badge && (
                  <span className="shrink-0 bg-white/20 text-white font-heading text-[10px] px-2 py-0.5 rounded-full whitespace-nowrap">{m.badge}</span>
                )}
              </div>
            </div>
            <div className="px-6 py-6 flex flex-col flex-1">
              <div className="mb-4 pb-4 border-b border-[#EDE7DF]">
                <span className="font-heading text-4xl text-[#82614A]">{m.classes}</span>
                <p className="font-heading text-xs text-[#9b9b9b] uppercase tracking-wide mt-0.5">{m.classLabel}</p>
              </div>
              <div className={m.note ? "mb-2" : "mb-6"}>
                <p className="font-heading text-3xl text-[#1A1410]">{m.price} <span className="text-base text-[#A48D78]">+ HST</span></p>
                <p className="font-heading text-xs text-[#A48D78]">{m.priceSub}</p>
              </div>
              {m.note && <p className="font-heading text-[11px] mb-6 text-[#82614A]">⏳ {m.note}</p>}
              <Link href="/pricing" className="mt-auto block w-full py-3 rounded-full font-heading text-sm text-center text-white bg-[#82614A] hover:bg-[#6d5038] transition">
                View Pricing
              </Link>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
