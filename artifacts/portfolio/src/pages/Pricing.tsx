import React from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import {
  CheckCircle2, ArrowRight, Zap, Search, BarChart3,
  Clock, RefreshCw, ShieldCheck, Star
} from "lucide-react";
import { Button } from "@/components/ui/button";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.55, delay },
});

const plans = [
  {
    id: "setup",
    badge: "Most Popular",
    badgeColor: "var(--google-blue)",
    icon: Zap,
    iconBg: "var(--google-blue)",
    title: "Google Ads Campaign Setup",
    price: "$250",
    tagline: "Everything you need to launch a high-converting Google Ads campaign from scratch.",
    deliveryDays: "3–5 business days",
    revisions: "1 revision included",
    highlight: true,
    features: [
      "Responsive Search Ads (RSA) Setup",
      "Performance Max Campaigns Setup",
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
  },
  {
    id: "audit",
    badge: "Quick Win",
    badgeColor: "var(--google-yellow)",
    icon: Search,
    iconBg: "var(--google-red)",
    title: "Google Ads Audit & Optimization",
    price: "$150",
    tagline: "Already running ads? Find out exactly where your budget is leaking — and how to fix it.",
    deliveryDays: "3 business days",
    revisions: "1 revision included",
    highlight: false,
    features: [
      "Full account audit",
      "Detailed PDF report (issues + prioritized fixes)",
      "Keyword analysis & wasted spend review",
      "Ad copy & quality score review",
      "Campaign structure assessment",
      "Budget efficiency analysis",
    ],
  },
  {
    id: "tracking",
    badge: "Foundation",
    badgeColor: "var(--google-green)",
    icon: BarChart3,
    iconBg: "var(--google-green)",
    title: "Conversion Tracking Setup",
    price: "$120",
    tagline: "Stop guessing. Know exactly which keywords and ads are generating real leads and calls.",
    deliveryDays: "3 business days",
    revisions: "1 revision included",
    highlight: false,
    features: [
      "Google Tag Manager (GTM) setup",
      "Google Ads conversion tag configuration",
      "Phone call tracking setup",
      "Form submission tracking",
      "Testing & verification",
      "Screenshot-based tracking report",
    ],
  },
];

const trustBadges = [
  { icon: ShieldCheck, text: "100% Transparent Deliverables" },
  { icon: Clock, text: "Fast Turnaround (3–5 Days)" },
  { icon: RefreshCw, text: "Revision Included" },
  { icon: Star, text: "Google Ads Certified" },
];

export default function Pricing() {
  return (
    <div className="flex flex-col w-full bg-[#0b1020]">

      {/* Hero */}
      <section className="bg-cta-mesh py-16 md:py-24 border-b border-white/10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center space-y-5">
            <motion.p className="text-sm font-semibold uppercase tracking-widest text-[var(--google-blue)]" {...fadeUp(0)}>
              Transparent Pricing
            </motion.p>
            <motion.h1
              className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight"
              {...fadeUp(0.08)}
            >
              One-Time Services. <span className="text-[var(--google-blue)]">Clear Pricing.</span> Real Results.
            </motion.h1>
            <motion.p className="text-base md:text-lg text-white/60 leading-relaxed" {...fadeUp(0.16)}>
              No monthly retainers. No hidden fees. Just focused, high-quality Google Ads work — delivered fast.
            </motion.p>

            {/* Trust badges */}
            <motion.div className="flex flex-wrap justify-center gap-3 pt-4" {...fadeUp(0.22)}>
              {trustBadges.map(({ icon: Icon, text }, i) => (
                <div key={i} className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.06] border border-white/10 text-xs font-medium text-white/60">
                  <Icon className="w-3.5 h-3.5 text-[var(--google-blue)]" />
                  {text}
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-16 md:py-24 bg-[#0b1020]">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto items-start">
            {plans.map((plan, i) => {
              const Icon = plan.icon;
              return (
                <motion.div
                  key={plan.id}
                  className={`relative flex flex-col rounded-2xl border overflow-hidden transition-all duration-300 ${
                    plan.highlight
                      ? "border-[var(--google-blue)]/60 bg-[#0d1830] shadow-2xl shadow-blue-900/30 ring-1 ring-[var(--google-blue)]/20"
                      : "border-white/10 bg-white/[0.04] hover:border-white/20"
                  }`}
                  {...fadeUp(i * 0.1)}
                >
                  {/* Top color bar */}
                  <div className="h-1 w-full" style={{ backgroundColor: plan.iconBg }} />

                  {/* Badge */}
                  <div className="px-6 pt-5 pb-0">
                    <span
                      className="inline-block px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider"
                      style={{ backgroundColor: `${plan.badgeColor}20`, color: plan.badgeColor }}
                    >
                      {plan.badge}
                    </span>
                  </div>

                  <div className="p-6 flex flex-col gap-5 flex-1">
                    {/* Icon + Title */}
                    <div className="space-y-3">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center"
                        style={{ backgroundColor: `${plan.iconBg}20` }}
                      >
                        <Icon className="w-6 h-6" style={{ color: plan.iconBg }} />
                      </div>
                      <h2 className="font-display text-xl font-bold text-white leading-snug">{plan.title}</h2>
                      <p className="text-sm text-white/50 leading-relaxed">{plan.tagline}</p>
                    </div>

                    {/* Price */}
                    <div className="flex items-end gap-2 py-4 border-y border-white/10">
                      <span className="font-display text-5xl font-bold text-white">{plan.price}</span>
                      <span className="text-white/40 text-sm mb-1.5">one-time</span>
                    </div>

                    {/* Delivery + Revision */}
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center gap-2 text-xs font-medium text-white/50">
                        <Clock className="w-3.5 h-3.5 text-[var(--google-yellow)]" />
                        <span>Delivered in <strong className="text-white/80">{plan.deliveryDays}</strong></span>
                      </div>
                      <div className="flex items-center gap-2 text-xs font-medium text-white/50">
                        <RefreshCw className="w-3.5 h-3.5 text-[var(--google-blue)]" />
                        <span>{plan.revisions}</span>
                      </div>
                    </div>

                    {/* Features */}
                    <ul className="space-y-2.5 flex-1">
                      {plan.features.map((feature, fi) => (
                        <li key={fi} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-[var(--google-green)]" />
                          <span className="text-sm text-white/70 leading-snug">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {/* CTA */}
                    <Link href={`/contact?service=${encodeURIComponent(plan.title)}`}>
                      <Button
                        size="lg"
                        className={`w-full h-12 text-sm font-bold mt-2 ${
                          plan.highlight
                            ? "bg-[var(--google-blue)] hover:bg-[var(--google-blue)]/90 text-white shadow-lg shadow-blue-500/20"
                            : "bg-white/10 hover:bg-white/15 text-white border border-white/20"
                        }`}
                      >
                        Order Now
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Note below cards */}
          <motion.p className="text-center text-xs text-white/30 mt-10 max-w-xl mx-auto" {...fadeUp(0.3)}>
            All prices are in USD. Payment is collected before work begins. Scope is confirmed via a brief discovery call or questionnaire.
          </motion.p>
        </div>
      </section>

      {/* Value Section */}
      <section className="py-16 md:py-20 bg-[#0d1424] border-t border-white/10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-5xl mx-auto">
            <motion.div className="text-center mb-12 space-y-3" {...fadeUp(0)}>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">Why These Services Are Worth It</h2>
              <p className="text-white/50 text-base max-w-2xl mx-auto">Every dollar you spend on a poorly structured campaign is a dollar wasted. A proper setup pays for itself in days.</p>
            </motion.div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {[
                { title: "Stop Wasting Ad Spend", desc: "A proper campaign structure and negative keyword list can cut wasted spend by 30–50% from week one.", color: "var(--google-red)" },
                { title: "Know What's Working", desc: "With accurate conversion tracking, you'll finally know which keywords and ads are generating real leads.", color: "var(--google-blue)" },
                { title: "Scale With Confidence", desc: "Once your foundation is right, scaling is predictable — more budget in, proportionally more leads out.", color: "var(--google-green)" },
              ].map((v, i) => (
                <motion.div key={i} className="p-6 bg-white/[0.04] border border-white/10 rounded-2xl" {...fadeUp(i * 0.08)}>
                  <div className="w-2 h-2 rounded-full mb-4" style={{ backgroundColor: v.color }} />
                  <h3 className="font-display text-base font-bold text-white mb-2">{v.title}</h3>
                  <p className="text-sm text-white/50 leading-relaxed">{v.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-20 bg-[#0b1020] border-t border-white/10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto">
            <motion.h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-10 text-center" {...fadeUp(0)}>
              Common Questions
            </motion.h2>
            <div className="space-y-5">
              {[
                { q: "What do I need to provide?", a: "Just access to your Google Ads account (or a new one if starting fresh), your business details, target location, and the services you want to promote. I handle everything else." },
                { q: "Do you offer ongoing management?", a: "These are one-time setup/audit services. If you need ongoing monthly management, reach out via the contact form and we can discuss a custom arrangement." },
                { q: "What if I'm not happy with the work?", a: "Each service includes 1 revision round. If something isn't right, I'll fix it. My goal is to deliver work you're confident in." },
                { q: "How do I pay?", a: "After we confirm the scope via a short discussion, payment is collected upfront via the method that works for you. Work begins immediately after payment." },
                { q: "Can I order more than one service?", a: "Absolutely. Many clients start with the Conversion Tracking Setup first, then move to the Campaign Setup — which is the ideal order for best results." },
              ].map((faq, i) => (
                <motion.div key={i} className="p-5 bg-white/[0.04] border border-white/10 rounded-xl" {...fadeUp(i * 0.06)}>
                  <h3 className="font-semibold text-white mb-2 text-sm">{faq.q}</h3>
                  <p className="text-sm text-white/50 leading-relaxed">{faq.a}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 md:py-20 bg-cta-mesh border-t border-white/10">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div className="max-w-2xl mx-auto text-center space-y-6" {...fadeUp(0)}>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-white">
              Ready to Place Your Order?
            </h2>
            <p className="text-white/60 text-base md:text-lg leading-relaxed">
              Click the button below, fill in your project details, and I'll get back to you within 24 hours to confirm scope and next steps.
            </p>
            <Link href="/contact">
              <Button size="lg" className="h-14 px-8 text-base font-bold bg-[var(--google-blue)] hover:bg-[var(--google-blue)]/90 text-white shadow-lg shadow-blue-500/25 w-full sm:w-auto">
                Order Now — Get Started
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <p className="text-xs text-white/30">Response within 24 hours · Work starts after payment · Satisfaction guaranteed</p>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
