import React from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import {
  CheckCircle2,
  ArrowRight,
  Clock,
  RefreshCw,
  DollarSign,
  FileSearch,
  Settings2,
  BarChart2,
  Target,
  LayoutDashboard,
  Wrench,
} from "lucide-react";
import { Button } from "@/components/ui/button";

/* ─── Data ──────────────────────────────────────────────────────────────── */

const SERVICES = [
  {
    id: "audit",
    number: "01",
    accent: "var(--google-blue)",
    accentHex: "#4285F4",
    Icon: FileSearch,
    title: "Google Ads Campaign Audit",
    overview:
      "Identify what's holding back your Google Ads campaigns. I'll perform a comprehensive audit of your account to uncover wasted ad spend, conversion tracking issues, keyword gaps, bidding problems, and missed optimization opportunities. You'll receive a clear, prioritized action plan to improve performance and generate more qualified leads.",
    delivery: "3 Business Days",
    revisions: "2 Revisions",
    price: "$100",
    priceLabel: "One-time",
    ctaLabel: "Get Your Audit — $100",
    included: [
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
      "Comprehensive Audit Report (PDF)",
      "Action Plan",
      "Improvement Recommendations",
    ],
  },
  {
    id: "setup",
    number: "02",
    accent: "var(--google-red)",
    accentHex: "#EA4335",
    Icon: Settings2,
    title: "Google Ads Campaign Setup",
    overview:
      "Launch a well-structured Google Ads campaign built to attract qualified leads and maximize your advertising budget from day one.",
    delivery: "3 Business Days",
    revisions: "2 Revisions",
    price: "$150",
    priceLabel: "One-time",
    ctaLabel: "Get Started — $150",
    included: [
      "Responsive Search Ads (RSA) Setup",
      "Performance Max Campaigns Setup (If Needed)",
      "Keyword Research (high intent, low CPC)",
      "High-Converting Ad Copy",
      "Negative Keywords (eliminate wasted spend)",
      "Campaign & Ad Group Structure",
      "Competitor & Market Analysis",
      "Device & Location Targeting",
      "Audience Targeting & Remarketing",
      "Smart Bid Strategy (Max Conversions / Target CPA / Manual CPC)",
      "Ad Extensions (Sitelinks, Calls, Callouts, Structured Snippets)",
    ],
    deliverables: [
      "Fully Configured Google Ads Campaign",
      "Keyword List",
      "Ad Copy",
      "Campaign Structure Documentation",
    ],
  },
  {
    id: "management",
    number: "03",
    accent: "var(--google-green)",
    accentHex: "#34A853",
    Icon: BarChart2,
    title: "Google Ads Campaign Management",
    overview:
      "Keep your campaigns performing at their best with ongoing optimization, continuous monitoring, and data-driven improvements.",
    delivery: "Ongoing Monthly",
    revisions: "Unlimited optimization during the active month",
    price: "$300",
    priceLabel: "Per Month",
    ctaLabel: "Get Started — $300/mo",
    included: [
      "Weekly Campaign Monitoring",
      "Search Terms Optimization",
      "Negative Keyword Updates",
      "Bid Adjustments",
      "Budget Optimization",
      "Ad Copy Testing",
      "Keyword Expansion",
      "Quality Score Improvement",
      "Conversion Rate Optimization",
      "Landing Page Recommendations",
      "Weekly Performance Reporting",
    ],
    deliverables: [
      "Weekly Performance Report",
      "Growth Recommendations",
    ],
  },
  {
    id: "tracking",
    number: "04",
    accent: "var(--google-yellow)",
    accentHex: "#FBBC04",
    Icon: Target,
    title: "Conversion Tracking Setup",
    overview:
      "Measure every valuable action accurately, so your Google Ads decisions are based on real data, not guesswork.",
    delivery: "3 Business Days",
    revisions: "2 Revisions",
    price: "$120",
    priceLabel: "One-time",
    ctaLabel: "Get Started — $120",
    included: [
      "Google Tag Manager Setup",
      "Google Ads Conversion Tracking",
      "GA4 Integration",
      "Form Submission Tracking",
      "Phone Call Tracking",
      "Click-to-Call Tracking",
    ],
    deliverables: [
      "Fully Functional Conversion Tracking",
      "GTM Container Configuration",
      "Tracking Documentation",
    ],
  },
  {
    id: "landing-page",
    number: "05",
    accent: "var(--google-blue)",
    accentHex: "#4285F4",
    Icon: LayoutDashboard,
    title: "Landing Page Audit",
    overview:
      "Discover why visitors aren't converting and receive actionable recommendations to improve your landing page's conversion rate.",
    delivery: "3 Business Days",
    revisions: "2 Revisions",
    price: "$50",
    priceLabel: "One-time",
    ctaLabel: "Get Started — $50",
    included: [
      "Mobile Experience Review",
      "Page Speed Analysis",
      "CTA Evaluation",
      "Lead Form Review",
      "Content Relevance Review",
      "Trust Signals Assessment",
      "User Experience Analysis",
      "Conversion Optimization Recommendations",
    ],
    deliverables: [
      "Landing Page Audit Report",
      "Conversion Improvement Checklist",
      "Priority Fix Recommendations",
    ],
  },
];

const WHY_WORK = [
  "Google Ads Specialist Focused on Local Service Businesses",
  "Data-Driven Strategy",
  "Conversion-Focused Campaigns",
  "Transparent Communication",
  "Actionable Recommendations",
  "Performance-Oriented Approach",
  "No One-Size-Fits-All Solutions",
  "Dedicated to Maximizing ROI",
];

const INDUSTRIES = [
  "Roofing", "Plumbing", "HVAC", "Electrical", "Pest Control",
  "Cleaning Services", "Junk Removal", "Pressure Washing", "Moving Companies",
  "Auto Detailing", "PPF & Vinyl Wrap", "Painting Contractors", "Tree Services",
  "Garage Door Services", "Locksmith Services", "Dental Clinics",
  "Home Remodeling", "Flooring Contractors", "Kitchen & Bathroom Remodeling",
  "Other Local Service Businesses",
];

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55 } },
};

/* ─── Component ─────────────────────────────────────────────────────────── */

export default function Services() {
  return (
    <div className="flex flex-col w-full bg-[#0f172a]">

      {/* ── Hero ── */}
      <section className="bg-cta-mesh pt-20 pb-16 border-b border-white/10">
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
              Each service is built for one purpose — turning your ad spend into consistent, qualified leads for your service business.
            </motion.p>

            {/* Quick jump links */}
            <motion.div
              className="flex flex-wrap justify-center gap-2 pt-2"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4, delay: 0.25 }}
            >
              {SERVICES.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="text-xs font-medium px-3 py-1.5 rounded-full border border-white/15 text-white/60 hover:text-white hover:border-white/30 transition-colors"
                >
                  {s.number}. {s.title}
                </a>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Service Cards ── */}
      <section className="py-16 md:py-24 bg-[#0f172a]">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-5xl mx-auto space-y-12">
            {SERVICES.map((service) => (
              <motion.div
                key={service.id}
                id={service.id}
                className="scroll-mt-24"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-60px" }}
                variants={fadeUp}
              >
                <div className="rounded-2xl overflow-hidden border border-white/10 bg-white/[0.04] hover:border-white/20 transition-colors">

                  {/* Top colour bar */}
                  <div className="h-1 w-full" style={{ background: `linear-gradient(90deg, ${service.accentHex} 0%, ${service.accentHex}99 100%)` }} />

                  <div className="p-6 md:p-10 space-y-8">

                    {/* ── Header ── */}
                    <div className="flex flex-col sm:flex-row sm:items-start gap-5">
                      {/* Icon + number */}
                      <div className="shrink-0">
                        <div className="w-14 h-14 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${service.accentHex}20` }}>
                          <service.Icon className="w-7 h-7" style={{ color: service.accent }} />
                        </div>
                      </div>

                      {/* Title + overview */}
                      <div className="flex-1 space-y-2">
                        <div className="flex items-center gap-3 flex-wrap">
                          <span className="text-xs font-bold uppercase tracking-[0.2em] text-white/25">{service.number}</span>
                          <h2 className="font-display text-2xl md:text-3xl font-bold text-white">{service.title}</h2>
                        </div>
                        <p className="text-white/55 leading-relaxed">{service.overview}</p>
                      </div>

                      {/* Price badge */}
                      <div className="shrink-0 sm:self-start">
                        <div className="rounded-xl px-5 py-4 text-center min-w-[130px] border" style={{ backgroundColor: `${service.accentHex}12`, borderColor: `${service.accentHex}40` }}>
                          <div className="flex items-center justify-center gap-0.5">
                            <span className="text-base font-bold mt-0.5" style={{ color: service.accent }}>$</span>
                            <span className="font-display text-3xl font-bold text-white leading-none">
                              {service.price.replace("$", "")}
                            </span>
                          </div>
                          <p className="text-xs text-white/40 mt-1">{service.priceLabel}</p>
                        </div>
                      </div>
                    </div>

                    {/* ── Meta row ── */}
                    <div className="flex flex-wrap gap-4 text-sm">
                      <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-lg px-3 py-2">
                        <Clock className="w-4 h-4 text-white/40" />
                        <span className="text-white/70 font-medium">Delivery:</span>
                        <span className="text-white/90">{service.delivery}</span>
                      </div>
                      <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-lg px-3 py-2">
                        <RefreshCw className="w-4 h-4 text-white/40" />
                        <span className="text-white/70 font-medium">Revisions:</span>
                        <span className="text-white/90">{service.revisions}</span>
                      </div>
                    </div>

                    {/* ── Included + Deliverables ── */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                      {/* What's Included */}
                      <div>
                        <h3 className="text-xs font-bold uppercase tracking-[0.18em] mb-4" style={{ color: service.accentHex }}>
                          What's Included
                        </h3>
                        <ul className="space-y-2.5">
                          {service.included.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                              <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" style={{ color: service.accent }} />
                              <span className="text-sm text-white/75 leading-snug">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Deliverables + CTA */}
                      <div className="space-y-6 flex flex-col">
                        <div>
                          <h3 className="text-xs font-bold uppercase tracking-[0.18em] mb-4" style={{ color: service.accentHex }}>
                            Deliverables
                          </h3>
                          <ul className="space-y-2.5">
                            {service.deliverables.map((d) => (
                              <li key={d} className="flex items-start gap-2.5">
                                <div className="w-5 h-5 rounded-md shrink-0 mt-0.5 flex items-center justify-center" style={{ backgroundColor: `${service.accentHex}20` }}>
                                  <Wrench className="w-3 h-3" style={{ color: service.accent }} />
                                </div>
                                <span className="text-sm text-white/75 leading-snug">{d}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* CTA */}
                        <div className="mt-auto pt-2">
                          <Link href={`/free-audit?service=${service.title}`}>
                            <Button
                              size="lg"
                              className="w-full h-12 text-base font-semibold text-white shadow-lg"
                              style={{ backgroundColor: service.accentHex }}
                            >
                              {service.ctaLabel}
                              <ArrowRight className="ml-2 w-4 h-4" />
                            </Button>
                          </Link>
                          <p className="text-xs text-white/25 text-center mt-2">
                            No commitment · Response within 24 hours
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

      {/* ── Why Work With Me ── */}
      <section className="py-16 md:py-24 bg-[#111827] border-t border-white/10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-5xl mx-auto">
            <motion.div
              className="text-center mb-12"
              initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}
            >
              <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-3">Why Work With Me</h2>
              <p className="text-white/55 max-w-xl mx-auto">I'm not a generalist agency. I focus exclusively on Google Ads for local service businesses.</p>
            </motion.div>

            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
              initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}
            >
              {WHY_WORK.map((reason, i) => (
                <div key={reason} className="flex items-start gap-3 bg-white/5 border border-white/10 rounded-xl p-4 hover:border-[var(--google-blue)]/30 transition-colors">
                  <div className="w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5" style={{ backgroundColor: ["#4285F420","#EA433520","#34A85320","#FBBC0420"][i % 4] }}>
                    <CheckCircle2 className="w-3.5 h-3.5" style={{ color: ["var(--google-blue)","var(--google-red)","var(--google-green)","var(--google-yellow)"][i % 4] }} />
                  </div>
                  <span className="text-sm text-white/75 leading-snug">{reason}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Industries ── */}
      <section className="py-16 md:py-20 bg-[#0f172a] border-t border-white/10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-5xl mx-auto">
            <motion.div
              className="text-center mb-10"
              initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}
            >
              <h2 className="font-display text-3xl font-bold text-white mb-3">Industries I Work With</h2>
              <p className="text-white/55">Specializing in local service businesses across these verticals.</p>
            </motion.div>

            <motion.div
              className="flex flex-wrap gap-2.5 justify-center"
              initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}
            >
              {INDUSTRIES.map((industry) => (
                <span
                  key={industry}
                  className="text-sm px-4 py-2 rounded-full border border-white/15 text-white/65 bg-white/5 hover:border-[var(--google-blue)]/40 hover:text-white transition-colors cursor-default"
                >
                  {industry}
                </span>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 bg-[#111827] border-t border-white/10">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <div className="max-w-2xl mx-auto space-y-4">
            <h2 className="font-display text-3xl font-bold text-white">Not sure which service you need?</h2>
            <p className="text-white/55 leading-relaxed">
              Book a free 30-minute strategy call. I'll review your situation and recommend exactly which service will move the needle fastest for your business.
            </p>
            <div className="pt-4">
              <Link href="/free-audit">
                <Button size="lg" className="h-13 px-8 text-base font-semibold bg-[var(--google-blue)] hover:bg-[var(--google-blue)]/90 text-white shadow-lg shadow-blue-500/20">
                  Book a Free Strategy Call
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
