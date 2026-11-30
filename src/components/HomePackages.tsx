"use client";

import Link from "next/link";
import { useNewPricingLive } from "@/lib/launch";

type Card = { name: string; sub: string; badge?: string; classes: string; classLabel: string; price: string; priceSub: string; note?: string };

const newCards: Card[] = [
  { name: "Haus 4 Monthly", sub: "Monthly", classes: "4", classLabel: "classes per billing month", price: "$139", priceSub: "per month + HST" },
  { name: "Haus 8 Monthly", sub: "Monthly", classes: "8", classLabel: "classes per billing month", price: "$239", priceSub: "per month + HST" },
  { name: "Haus Unlimited Monthly", sub: "Monthly", classes: "∞", classLabel: "1 class per day", price: "$339", priceSub: "per month + HST" },
];

// Shown until the new pricing goes live (Dec 1).
const oldCards: Card[] = [
  { name: "The Haus Flow", sub: "14 Days", badge: "Most Popular", classes: "4", classLabel: "classes · 1 per day", price: "$89", priceSub: "$22.25 per class" },
  { name: "The Haus Intro", sub: "10 Days", badge: "New Clients Only", classes: "2", classLabel: "classes · 1 per day", price: "$40", priceSub: "introductory rate", note: "Available until November 30" },
  { name: "The Haus Unlimited", sub: "Monthly", classes: "30", classLabel: "classes per month · 1 per day", price: "$199", priceSub: "unlimited access", note: "Available until November 30" },
];

export default function HomePackages() {
  const live = useNewPricingLive();
  const cards = live ? newCards : oldCards;
  return (
    <>
      <p className="font-heading text-lg text-center italic text-[#A48D78] mb-12">
        {live ? "Memberships to match where you are right now." : "Flexible packages to match where you are right now."}
      </p>
      <div className={`grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto ${live === null ? "invisible" : ""}`}>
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
                <p className="font-heading text-3xl text-[#1A1410]">{m.price}</p>
                <p className="font-heading text-xs text-[#A48D78]">{m.priceSub}</p>
              </div>
              {m.note && <p className="font-heading text-[11px] mb-6 text-[#82614A]">⏳ {m.note}</p>}
              <Link href={live ? "/pricing" : "/book-now"} className="mt-auto block w-full py-3 rounded-full font-heading text-sm text-center text-white bg-[#82614A] hover:bg-[#6d5038] transition">
                {live ? "View Pricing" : "Get Started"}
              </Link>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
