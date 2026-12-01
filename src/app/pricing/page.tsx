"use client";

import Link from "next/link";
import Script from "next/script";
import { Layers, Package } from "lucide-react";
import { useState } from "react";
import { useNewPricingLive } from "@/lib/launch";

type Tab = "packages" | "classPacks";

type Plan = {
  name: string;
  duration: string;
  classes: number | null;
  classLabel: string;
  price: string;
  priceSub: string;
  badge: string | null;
  note?: string;
  href?: string; // direct WellnessLiving checkout link
};

const packagePlans: Plan[] = [
  {
    name: "Haus 4 Monthly",
    duration: "Monthly",
    classes: 4,
    classLabel: "classes per billing month",
    price: "$139",
    priceSub: "per month + HST",
    badge: null,
    href: "https://app.wellnessliving.com/rs/catalog-payment.html?k_id=4390752&sid_purchase_item=promotion&id_sale=1&k_business=729865",
  },
  {
    name: "Haus 8 Monthly",
    duration: "Monthly",
    classes: 8,
    classLabel: "classes per billing month",
    price: "$239",
    priceSub: "per month + HST",
    badge: null,
    href: "https://app.wellnessliving.com/rs/catalog-payment.html?k_id=4390750&sid_purchase_item=promotion&id_sale=1&k_business=729865",
  },
  {
    name: "Haus Unlimited Monthly",
    duration: "Monthly",
    classes: null,
    classLabel: "1 class per day",
    price: "$339",
    priceSub: "per month + HST",
    badge: null,
    href: "https://app.wellnessliving.com/rs/catalog-payment.html?k_id=4390746&sid_purchase_item=promotion&id_sale=1&k_business=729865",
  },
];

const classPackPlans: Plan[] = [
  {
    name: "3 Class Pack",
    duration: "2 Months",
    classes: 3,
    classLabel: "visits over 2 months",
    price: "$110",
    priceSub: "+ HST",
    badge: null,
    href: "https://app.wellnessliving.com/rs/catalog-payment.html?k_id=4390757&sid_purchase_item=promotion&id_sale=1&k_business=729865",
  },
  {
    name: "10 Class Pack",
    duration: "5 Months",
    classes: 10,
    classLabel: "visits over 5 months",
    price: "$320",
    priceSub: "+ HST",
    badge: null,
    href: "https://app.wellnessliving.com/rs/catalog-payment.html?k_id=4390756&sid_purchase_item=promotion&id_sale=1&k_business=729865",
  },
  {
    name: "Single Reformer Class",
    duration: "Drop-in",
    classes: 1,
    classLabel: "class",
    price: "$40",
    priceSub: "+ HST",
    badge: null,
    href: "https://app.wellnessliving.com/rs/catalog-payment.html?k_id=4390759&sid_purchase_item=promotion&id_sale=1&k_business=729865",
  },
];

// Shown until the new pricing goes live (Dec 1).
const oldPackagePlans: Plan[] = [
  { name: "The Haus Intro", duration: "10 Days", classes: 2, classLabel: "classes · 1 per day", price: "$40", priceSub: "introductory rate", badge: "New Clients Only", note: "Available until November 30" },
  { name: "The Haus Unlimited", duration: "Monthly", classes: 30, classLabel: "classes per month · 1 per day", price: "$199", priceSub: "unlimited access", badge: null, note: "Available until November 30" },
  { name: "The Haus Flow", duration: "14 Days", classes: 4, classLabel: "classes · 1 per day", price: "$89", priceSub: "$22.25 per class", badge: "Most Popular" },
];

const oldClassPackPlans: Plan[] = [
  { name: "5 Class Pack", duration: "3 Months", classes: 5, classLabel: "classes per 3 months", price: "$180", priceSub: "$36 per class", badge: null },
  { name: "10 Class Pack", duration: "6 Months", classes: 10, classLabel: "classes per 6 months", price: "$320", priceSub: "$32 per class", badge: null },
  { name: "20 Class Pack", duration: "6 Months", classes: 20, classLabel: "classes per 6 months", price: "$600", priceSub: "$30 per class", badge: null },
  { name: "50 Class Pack", duration: "1 Year", classes: 50, classLabel: "classes per year", price: "$1,350", priceSub: "$27 per class", badge: "Best Value" },
];

export default function PricingPage() {
  const [activeTab, setActiveTab] = useState<Tab>("packages");
  const live = useNewPricingLive();
  const packages = live ? packagePlans : oldPackagePlans;
  const classPacks = live ? classPackPlans : oldClassPackPlans;
  const hst = live ? "All prices are plus HST. " : "";

  return (
    <div className="w-full">
      <Script src="https://widgets.wellnessliving.com/store/widget.js" type="module" strategy="afterInteractive" />
      {/* Page Header */}
      <section className="bg-[#82614A] py-20">
        <div className="max-w-[1440px] mx-auto px-6 text-center">
          <h1 className="font-heading font-light text-5xl md:text-7xl text-white mb-6">
            Simple, Transparent Pricing
          </h1>
          <p className="font-heading text-xl md:text-2xl text-white/90 max-w-3xl mx-auto italic">
            Choose the option that fits your lifestyle and goals.
          </p>
        </div>
      </section>

      {/* Tab Toggle Section */}
      <section className="py-20 bg-[#F5F2EC]">
        <div className="max-w-[1440px] mx-auto px-6">

          {/* Toggle Buttons */}
          <div className="flex justify-center mb-14 px-4">
            <div className="inline-flex rounded-full p-1 gap-1 sm:gap-2 bg-[#E8E2D8] shadow-inner flex-wrap sm:flex-nowrap">
              <button
                onClick={() => setActiveTab("packages")}
                className={`flex items-center gap-1.5 sm:gap-2.5 px-3 sm:px-7 py-2 sm:py-3 text-xs sm:text-base rounded-full font-heading transition-all duration-300 whitespace-nowrap ${
                  activeTab === "packages"
                    ? "text-white shadow-md"
                    : "text-[#6b6b6b] hover:text-[#1A1410]"
                }`}
                style={activeTab === "packages" ? { backgroundColor: "#82614A" } : {}}
              >
                <Layers className="w-3 h-3 sm:w-4 sm:h-4" />
                <span className="hidden sm:inline">Memberships</span>
                <span className="sm:hidden">Memberships</span>
              </button>
              <button
                onClick={() => setActiveTab("classPacks")}
                className={`flex items-center gap-1.5 sm:gap-2.5 px-3 sm:px-7 py-2 sm:py-3 text-xs sm:text-base rounded-full font-heading transition-all duration-300 whitespace-nowrap ${
                  activeTab === "classPacks"
                    ? "text-white shadow-md"
                    : "text-[#6b6b6b] hover:text-[#1A1410]"
                }`}
                style={activeTab === "classPacks" ? { backgroundColor: "#82614A" } : {}}
              >
                <Package className="w-3 h-3 sm:w-4 sm:h-4" />
                <span className="hidden sm:inline">Class Packs</span>
                <span className="sm:hidden">Packs</span>
              </button>
            </div>
          </div>

          {/* ── PACKAGES ── */}
          {activeTab === "packages" && (
            <div>
              <div className="text-center mb-10">
                <div className="inline-block px-4 py-1 rounded-full mb-4 font-heading text-white text-sm bg-[#82614A]">
                  Memberships
                </div>
                <h2 className="font-heading text-4xl md:text-5xl text-[#1A1410] mb-3">
                  Find Your Rhythm
                </h2>
                <p className="font-heading text-lg text-[#A48D78] italic max-w-xl mx-auto">
                  Monthly memberships for every stage of your Pilates journey.
                </p>
              </div>

              <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 ${live === null ? "invisible" : ""}`}>
                {packages.map((plan, index) => (
                  <div
                    key={index}
                    className="relative bg-white rounded-2xl overflow-hidden flex flex-col transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border-2 border-[#82614A]"
                  >
                    <div className="px-5 py-4 bg-[#82614A]">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-heading text-lg leading-tight text-white">
                            {plan.name}
                          </p>
                          <p className="font-heading text-xs mt-0.5 text-white/75">
                            {plan.duration}
                          </p>
                        </div>
                        {plan.badge && (
                          <span className="shrink-0 bg-white/20 text-white font-heading text-[10px] px-2 py-0.5 rounded-full whitespace-nowrap">
                            {plan.badge}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="px-5 py-5 flex flex-col flex-1">
                      <div className="mb-4 pb-4 border-b border-[#EDE7DF]">
                        <span className="font-heading text-4xl text-[#82614A]">
                          {plan.classes ?? "∞"}
                        </span>
                        <p className="font-heading text-xs text-[#9b9b9b] uppercase tracking-wide mt-0.5">
                          {plan.classLabel}
                        </p>
                      </div>

                      <div className="mb-5">
                        <p className="font-heading text-3xl text-[#1A1410]">
                          {plan.price}
                        </p>
                        <p className="font-heading text-xs text-[#A48D78]">
                          {plan.priceSub}
                        </p>
                      </div>

                      {plan.note && (
                        <p className="font-heading text-[11px] mb-4 text-[#82614A]">⏳ {plan.note}</p>
                      )}

                      {plan.href ? (
                        <a
                          href={plan.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-auto block w-full py-2.5 rounded-full font-heading text-sm text-center text-white bg-[#82614A] hover:bg-[#6d5038] transition"
                        >
                          Purchase
                        </a>
                      ) : (
                        <button
                          onClick={() => document.getElementById("packages-store")?.scrollIntoView({ behavior: "smooth" })}
                          className="mt-auto block w-full py-2.5 rounded-full font-heading text-sm text-center text-white bg-[#82614A] hover:bg-[#6d5038] transition"
                        >
                          Purchase
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {live && (
                <p className="font-heading text-center text-[#6b6b6b] mt-8 text-xs leading-relaxed max-w-4xl mx-auto">
                  All three memberships are subject to recurring dues agreement signed by members and begin as a 60-day program, and will automatically renew and continue on a month-to-month basis, provided that you may cancel after your initial 60-days recurring dues term by providing us with no less than 30 days advance written notice either in person or by email. Unused Haus 4 and Haus 8 credits expire at the end of each billing month. Existing late cancellation and no-show fees apply.
                </p>
              )}

              <p className="font-heading text-center text-[#A48D78] mt-8 text-sm">
                {hst}Memberships and packs can be purchased online or at the studio. Questions?{" "}
                <a href="mailto:info@pilateshaus.ca" className="underline hover:text-[#82614A]">
                  info@pilateshaus.ca
                </a>
              </p>
            </div>
          )}

          {/* ── CLASS PACKS ── */}
          {activeTab === "classPacks" && (
            <div>
              <div className="text-center mb-10">
                <div className="inline-block px-4 py-1 rounded-full mb-4 font-heading text-white text-sm bg-[#82614A]">
                  Class Packs
                </div>
                <h2 className="font-heading text-4xl md:text-5xl text-[#1A1410] mb-3">
                  Pre-Pay for Multiple Classes
                </h2>
                <p className="font-heading text-lg text-[#A48D78] italic max-w-xl mx-auto">
                  Save money and plan ahead with our class packs.
                </p>
              </div>

              <div className={`grid grid-cols-1 sm:grid-cols-2 ${classPacks.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"} gap-6 ${live === null ? "invisible" : ""}`}>
                {classPacks.map((plan, index) => (
                  <div
                    key={index}
                    className="relative bg-white rounded-2xl overflow-hidden flex flex-col transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border-2 border-[#82614A]"
                  >
                    <div className="px-5 py-4 bg-[#82614A]">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-heading text-lg leading-tight text-white">
                            {plan.name}
                          </p>
                          <p className="font-heading text-xs mt-0.5 text-white/75">
                            {plan.duration}
                          </p>
                        </div>
                        {plan.badge && (
                          <span className="shrink-0 bg-white/20 text-white font-heading text-[10px] px-2 py-0.5 rounded-full whitespace-nowrap">
                            {plan.badge}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="px-5 py-5 flex flex-col flex-1">
                      <div className="mb-4 pb-4 border-b border-[#EDE7DF]">
                        <span className="font-heading text-4xl text-[#82614A]">
                          {plan.classes}
                        </span>
                        <p className="font-heading text-xs text-[#9b9b9b] uppercase tracking-wide mt-0.5">
                          {plan.classLabel}
                        </p>
                      </div>

                      <div className="mb-5">
                        <p className="font-heading text-3xl text-[#1A1410]">
                          {plan.price}
                        </p>
                        <p className="font-heading text-xs text-[#A48D78]">
                          {plan.priceSub}
                        </p>
                      </div>

                      {plan.note && (
                        <p className="font-heading text-[11px] mb-4 text-[#82614A]">⏳ {plan.note}</p>
                      )}

                      {plan.href ? (
                        <a
                          href={plan.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-auto block w-full py-2.5 rounded-full font-heading text-sm text-center text-white bg-[#82614A] hover:bg-[#6d5038] transition"
                        >
                          Purchase
                        </a>
                      ) : (
                        <button
                          onClick={() => document.getElementById("packages-store")?.scrollIntoView({ behavior: "smooth" })}
                          className="mt-auto block w-full py-2.5 rounded-full font-heading text-sm text-center text-white bg-[#82614A] hover:bg-[#6d5038] transition"
                        >
                          Purchase
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <p className="font-heading text-center text-[#A48D78] mt-8 text-sm">
                {hst}Class packs can be purchased online or at the studio. Questions?{" "}
                <a href="mailto:info@pilateshaus.ca" className="underline hover:text-[#82614A]">
                  info@pilateshaus.ca
                </a>
              </p>
            </div>
          )}

          <section id="packages-store" className="w-full py-12">
            {/* @ts-ignore */}
            <wl-store-widget k_business="729865" k_skin="358493" k_location="" />
          </section>
        </div>
      </section>

    </div>
  );
}
