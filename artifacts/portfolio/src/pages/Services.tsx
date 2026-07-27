import React from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import {
  CheckCircle2,
  ArrowRight,
  FileSearch,
  Package,
  DollarSign,
} from "lucide-react";
import { Button } from "@/components/ui/button";

/* ─── Data ─────────────────────────────────────────────────────────────── */

const SERVICES = [
  {
    id: "audit",
    number: "01",
    accentColor: "var(--google-blue)",
    title: "Google Ads Campaign Audit",
    description:
      "Already running Google Ads but not seeing the returns you expected? I perform a forensic, line-by-line audit of your entire account — uncovering every wasted dollar, every structural flaw, and every missed opportunity.",
    price: "$100",
    priceNote: "One-time · Delivered within 48 hours",
    whatsIncluded: [
      "Google Ads Account Structure Review",
      "Campaign Settings Audit",
      "Keyword & Match Type Analysis",
      "Search Terms Analysis",
      "Negative Keyword Audit",
      "Ad Copy Review",
      "Ad Assets Review",
      "Conversion Tracking Audit",
      "Bidding Strategy Review",
      "Budget Analysis",
      "Audience & Location Review",
      "Device Performance Analysis",
      "Ad Schedule Review",
      "Quality Score Analysis",
      "Auction Insights Review",
      "Performance Metrics Analysis",
      "Prioritized Recommendations",
    ],
    deliverables: [
      {
        icon: FileSearch,
        title: "Comprehensive Audit Report (PDF)",
        desc: "A full written report covering every aspect of your account with data-backed findings.",
      },
      {
        icon: Package,
        title: "Action Plan",
        desc: "A step-by-step prioritised list of exactly what to fix and in what order for maximum impact.",
      },
      {
        icon: CheckCircle2,
        title: "Improvement Recommendations",
        desc: "Specific, actionable changes for campaigns, keywords, bids, ads, and settings.",
      },
    ],
  },
];

/* ─── Animation variants ────────────────────────────────────────────────── */

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55 } },
};

/* ─── Component ─────────────────────────────────────────────────────────── */

export default function Services() {
  return (
    <div className="flex flex-col w-full bg-[#0f172a]">

      {/* ── Hero ── */}
      <section className="bg-cta-mesh py-20 border-b border-white/10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center space-y-5">
            <motion.div
              className="inline-flex items-center rounded-full border border-white/20 px-3 py-1 text-xs font-semibold text-white/80 bg-white/10"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}
            >
              <span className="w-2 h-2 rounded-full bg-[var(--google-blue)] mr-2" />
              Specialized Google Ads Services
            </motion.div>
            <motion.h1
              className="font-display text-4xl md:text-5xl font-bold tracking-tight text-white"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.08 }}
            >
              What I Offer
            </motion.h1>
            <motion.p
              className="text-lg text-white/60 leading-relaxed"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.16 }}
            >
              Each service is designed with one goal in mind — turning your ad spend into measurable business growth.
            </motion.p>
          </div>
        </div>
      </section>

      {/* ── Service Cards ── */}
      <section className="py-20 md:py-28 bg-[#0f172a]">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-5xl mx-auto space-y-14">
            {SERVICES.map((service) => (
              <motion.div
                key={service.id}
                id={service.id}
                className="scroll-mt-24"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-80px" }}
                variants={fadeUp}
              >
                <div className="rounded-2xl overflow-hidden border border-white/10 bg-white/5 hover:border-white/20 transition-colors">
                  {/* Top colour bar */}
                  <div className="h-1 w-full flex">
                    <div className="flex-1 bg-[var(--google-blue)]" />
                    <div className="flex-1 bg-[var(--google-red)]" />
                    <div className="flex-1 bg-[var(--google-yellow)]" />
                    <div className="flex-1 bg-[var(--google-green)]" />
                  </div>

                  <div className="p-7 md:p-10 space-y-10">

                    {/* ── Header row ── */}
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-6">
                      <div className="space-y-3">
                        <span className="text-xs font-bold uppercase tracking-[0.18em] text-white/30">
                          {service.number}
                        </span>
                        <h2 className="font-display text-2xl md:text-3xl font-bold text-white">
                          {service.title}
                        </h2>
                        <p className="text-white/55 leading-relaxed max-w-xl">
                          {service.description}
                        </p>
                      </div>

                      {/* Price badge */}
                      <div className="shrink-0 self-start">
                        <div className="bg-[var(--google-blue)]/10 border border-[var(--google-blue)]/30 rounded-xl px-6 py-4 text-center min-w-[140px]">
                          <div className="flex items-center justify-center gap-1 mb-0.5">
                            <DollarSign className="w-4 h-4 text-[var(--google-blue)]" />
                            <span className="font-display text-3xl font-bold text-white leading-none">
                              {service.price.replace("$", "")}
                            </span>
                          </div>
                          <p className="text-xs text-white/40 mt-1.5 leading-snug">{service.priceNote}</p>
                        </div>
                      </div>
                    </div>

                    {/* ── What's Included + Deliverables ── */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

                      {/* What's Included */}
                      <div>
                        <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-white/40 mb-5">
                          What's Included
                        </h3>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-x-6 gap-y-3">
                          {service.whatsIncluded.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                              <CheckCircle2
                                className="w-4 h-4 mt-0.5 shrink-0 text-[var(--google-blue)]"
                              />
                              <span className="text-sm text-white/75 leading-snug">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Deliverables + CTA */}
                      <div className="space-y-6">
                        <div>
                          <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-white/40 mb-5">
                            Deliverables
                          </h3>
                          <div className="space-y-4">
                            {service.deliverables.map((d) => (
                              <div
                                key={d.title}
                                className="flex items-start gap-3 bg-white/[0.04] border border-white/10 rounded-xl p-4"
                              >
                                <div className="w-8 h-8 rounded-lg bg-[var(--google-blue)]/15 flex items-center justify-center shrink-0 mt-0.5">
                                  <d.icon className="w-4 h-4 text-[var(--google-blue)]" />
                                </div>
                                <div>
                                  <p className="text-sm font-semibold text-white mb-0.5">{d.title}</p>
                                  <p className="text-xs text-white/45 leading-relaxed">{d.desc}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="pt-2">
                          <Link href={`/free-audit?service=${service.id}`}>
                            <Button
                              size="lg"
                              className="w-full h-12 text-base font-semibold bg-[var(--google-blue)] hover:bg-[var(--google-blue)]/90 text-white shadow-lg shadow-blue-500/20"
                            >
                              Get Your Audit — $100
                              <ArrowRight className="ml-2 w-4 h-4" />
                            </Button>
                          </Link>
                          <p className="text-xs text-white/30 text-center mt-2">
                            One-time payment · No subscription · Results in 48 hrs
                          </p>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 bg-[#111827] border-t border-white/10">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-2xl mx-auto">
          <h2 className="font-display text-3xl font-bold mb-4 text-white">Not sure where to start?</h2>
          <p className="text-white/55 leading-relaxed mb-8">
            Book a free 30-minute strategy call. I'll review your current situation and tell you exactly which service will move the needle fastest for your business.
          </p>
          <Link href="/free-audit">
            <Button size="lg" className="h-13 px-8 text-base font-semibold bg-[var(--google-blue)] hover:bg-[var(--google-blue)]/90 text-white shadow-lg shadow-blue-500/20">
              Book a Free Strategy Call
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>

    </div>
  );
}
