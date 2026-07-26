import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

import client01 from "@/assets/client-results/client-01.jpg";
import client02 from "@/assets/client-results/client-02.jpg";
import client03 from "@/assets/client-results/client-03.jpg";
import client04 from "@/assets/client-results/client-04.jpg";

export default function CaseStudies() {
  const caseStudies = [
    {
      id: "hvac",
      client: "HVAC Company — Dallas, TX",
      industry: "Home Services",
      color: "var(--google-blue)",
      problem: "The client was spending $8,000/month on Google Ads but generating less than 15 leads. Their cost-per-lead (CPL) was over $500, making the channel unprofitable. They were bidding on broad match terms like 'air conditioning' which brought in irrelevant traffic from people looking for DIY repair tips.",
      solution: "We completely restructured the account. Moved to Exact and Phrase match keywords with high commercial intent (e.g., 'emergency AC repair Dallas'). Implemented a rigorous negative keyword list to filter out DIYers. Built dedicated, high-converting landing pages for different services instead of sending traffic to the homepage.",
      results: [
        { label: "Cost Per Lead", value: "-68%", text: "Decreased from $533 to $170" },
        { label: "Lead Volume", value: "3.2x", text: "Increased from 15 to 48 leads/month" },
        { label: "Conversion Rate", value: "24%", text: "Landing page conversion rate" },
      ],
    },
    {
      id: "dental",
      client: "Family Dental Clinic — Seattle, WA",
      industry: "Healthcare",
      color: "var(--google-green)",
      problem: "A growing dental practice needed more high-value patients (implants, Invisalign, cosmetic dentistry). Their previous agency was generating leads, but they were mostly for low-margin services or Medicare patients which the clinic didn't accept.",
      solution: "Shifted budget away from generic 'dentist near me' keywords to high-value specific treatments. Created separate campaigns for Implants and Invisalign. Set up offline conversion tracking to feed actual patient revenue data back into Google Ads, allowing the algorithm to optimize for value rather than just lead volume.",
      results: [
        { label: "High-Value Leads", value: "+145%", text: "Increase in implant/cosmetic inquiries" },
        { label: "ROAS", value: "4.8x", text: "Return on ad spend for high-value campaigns" },
        { label: "Patient Acquisition Cost", value: "-42%", text: "Reduction in CAC for premium services" },
      ],
    },
    {
      id: "cleaning",
      client: "Commercial Cleaning — Chicago, IL",
      industry: "B2B Services",
      color: "var(--google-red)",
      problem: "A B2B commercial cleaning company was struggling to break through the noise. Their ads were competing against massive national franchises, and they were paying $40+ per click without generating consistent qualified estimates.",
      solution: "Pivoted strategy to target specific industry niches (medical offices, schools, manufacturing). Wrote ad copy that specifically addressed the unique pain points of facility managers in those sectors. Implemented strict location targeting and bid adjustments based on the user's physical location within high-density commercial zones.",
      results: [
        { label: "Qualified Estimates", value: "+210%", text: "Increase in scheduled walk-throughs" },
        { label: "Cost Per Click", value: "-35%", text: "Reduced CPC through higher Quality Scores" },
        { label: "Close Rate", value: "38%", text: "From lead to signed annual contract" },
      ],
    },
  ];

  return (
    <div className="flex flex-col w-full bg-[#0f172a]">

      {/* Hero */}
      <section className="bg-cta-mesh py-20 border-b border-white/10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <motion.h1
              className="font-display text-4xl md:text-5xl font-bold tracking-tight text-white"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            >
              Real Results for Real Businesses
            </motion.h1>
            <motion.p
              className="text-lg md:text-xl text-white/60 leading-relaxed"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}
            >
              See how we've helped local service businesses turn unprofitable ad spend into predictable, scalable revenue streams.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <div className="bg-[#0f172a]">
        {caseStudies.map((study, index) => (
          <React.Fragment key={study.id}>
            <section className="py-24">
              <div className="container mx-auto px-4 md:px-6">
                <motion.div
                  className="max-w-5xl mx-auto"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6 }}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    {/* Context */}
                    <div className="lg:col-span-4 space-y-6">
                      <div className="inline-flex items-center rounded-full border border-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white/65 bg-white/5">
                        {study.industry}
                      </div>
                      <h2 className="font-display text-3xl font-bold text-white">{study.client}</h2>

                      <div className="pt-6 border-t border-white/10 space-y-6">
                        <div>
                          <h3 className="flex items-center gap-2 font-bold text-white mb-3 text-lg">
                            <span className="w-2 h-2 rounded-full bg-[var(--google-red)] inline-block"></span>
                            The Problem
                          </h3>
                          <p className="text-white/65 text-sm leading-relaxed">{study.problem}</p>
                        </div>
                        <div>
                          <h3 className="flex items-center gap-2 font-bold text-white mb-3 text-lg">
                            <span className="w-2 h-2 rounded-full bg-[var(--google-blue)] inline-block"></span>
                            The Solution
                          </h3>
                          <p className="text-white/65 text-sm leading-relaxed">{study.solution}</p>
                        </div>
                      </div>
                    </div>

                    {/* Results */}
                    <div className="lg:col-span-8">
                      <div className="h-full bg-white/5 border border-white/10 rounded-2xl p-8 md:p-12 flex flex-col justify-center">
                        <div className="h-1 w-full rounded-full mb-10" style={{ backgroundColor: study.color }} />
                        <h3 className="font-display text-2xl font-bold mb-10 text-center text-white">The Results</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                          {study.results.map((result, i) => (
                            <div key={i} className="text-center">
                              <div className="font-display text-4xl md:text-5xl font-bold mb-3" style={{ color: study.color }}>
                                {result.value}
                              </div>
                              <div className="font-bold text-white text-sm uppercase tracking-wider mb-2">{result.label}</div>
                              <p className="text-sm text-white/55">{result.text}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </section>

            {index < caseStudies.length - 1 && (
              <div className="w-full h-px bg-white/5" />
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Real Client Screenshots */}
      <section className="py-24 bg-[#0a1020] border-t border-white/10">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            className="max-w-5xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-center mb-14">
              <div className="inline-flex items-center rounded-full border border-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white/65 bg-white/5 mb-4">
                Live Dashboard Proof
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
                Real Client Google Ads Results
              </h2>
              <p className="text-white/55 text-base max-w-xl mx-auto">
                Unedited screenshots directly from Google Ads Manager — actual numbers from active campaigns managed by Pervej.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {[
                { img: client01, label: "Search Campaign", stats: "1,464 Impressions · 101 Clicks · $1,425 Spent" },
                { img: client02, label: "All Campaigns Overview", stats: "23.4K Clicks · 1.8K Conversions · $3.96 Avg. CPC" },
                { img: client03, label: "Performance Summary", stats: "29% Conv. Rate · 96 Conversions · $27.21 Cost/Conv." },
                { img: client04, label: "Long-Term Campaign", stats: "233K Clicks · 35.2M Impressions · $0.41 Avg. CPC" },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  className="group relative rounded-xl overflow-hidden border border-white/10 bg-white/5 hover:border-white/25 transition-all duration-300"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={item.img}
                      alt={item.label}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <div className="px-5 py-4">
                    <p className="font-semibold text-white text-sm mb-1">{item.label}</p>
                    <p className="text-white/50 text-xs">{item.stats}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <p className="text-center text-white/35 text-xs mt-8">
              Client identifiers blurred for confidentiality. Numbers are from real active accounts.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-cta-mesh border-t border-white/10">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="font-display text-3xl font-bold mb-6 text-white">Want results like these for your business?</h2>
          <p className="text-lg text-white/65 max-w-2xl mx-auto mb-10">
            Let's find out if we're a good fit. Book a free strategy session to discuss your current campaigns and growth goals.
          </p>
          <Link href="/free-audit">
            <Button size="lg" className="h-14 px-8 text-base font-semibold bg-[var(--google-blue)] hover:bg-[var(--google-blue)]/90 text-white shadow-lg shadow-blue-500/20">
              Book a Free Strategy Call
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
