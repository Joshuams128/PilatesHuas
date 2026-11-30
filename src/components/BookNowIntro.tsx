"use client";

import { useNewPricingLive } from "@/lib/launch";

// Shown only until the new pricing goes live (Dec 1).
const introOffers = [
  { name: "1 Week Unlimited", price: "$89", description: "Unlimited classes for 7 days" },
  { name: "The Haus Intro", price: "$40", description: "2 visits, valid 10 days · Available until November 30" },
];

export default function BookNowIntro() {
  const live = useNewPricingLive();
  if (live !== false) return null;
  return (
    <section className="py-12 bg-[#D9D2C6]">
      <div className="max-w-[1440px] mx-auto px-6">
        <h2 className="font-heading text-2xl text-center mb-8 text-[#1A1410]">New to Pilates Haus?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {introOffers.map((offer) => (
            <div key={offer.name} className="bg-white rounded-2xl p-6 text-center hover:shadow-lg transition">
              <h3 className="font-heading text-xl mb-2 text-[#1A1410]">{offer.name}</h3>
              <div className="font-heading text-4xl mb-2 text-[#82614A]">{offer.price}</div>
              <p className="font-heading text-sm text-[#1A1410]">{offer.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
