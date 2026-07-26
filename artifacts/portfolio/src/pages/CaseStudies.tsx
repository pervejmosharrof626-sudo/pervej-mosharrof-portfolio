import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

import client01 from "@/assets/client-results/client-01.jpg";
import client02 from "@/assets/client-results/client-02.jpg";
import client03 from "@/assets/client-results/client-03.jpg";
import client04 from "@/assets/client-results/client-04.jpg";

import pr01 from "@/assets/pdf-results/r01.jpg";
import pr13 from "@/assets/pdf-results/r13.jpg";
import pr18 from "@/assets/pdf-results/r18.jpg";
import pr22 from "@/assets/pdf-results/r22.jpg";
import pr29 from "@/assets/pdf-results/r29.jpg";
import pr30 from "@/assets/pdf-results/r30.jpg";
import pr31 from "@/assets/pdf-results/r31.jpg";
import pr32 from "@/assets/pdf-results/r32.jpg";
import pr33 from "@/assets/pdf-results/r33.jpg";
import pr34 from "@/assets/pdf-results/r34.jpg";
import pr35 from "@/assets/pdf-results/r35.jpg";
import pr36 from "@/assets/pdf-results/r36.jpg";
import pr37 from "@/assets/pdf-results/r37.jpg";
import pr38 from "@/assets/pdf-results/r38.jpg";
import pr39 from "@/assets/pdf-results/r39.jpg";
import pr40 from "@/assets/pdf-results/r40.jpg";
import pr41 from "@/assets/pdf-results/r41.jpg";
import pr42 from "@/assets/pdf-results/r42.jpg";
import pr43 from "@/assets/pdf-results/r43.jpg";
import pr44 from "@/assets/pdf-results/r44.jpg";
import pr45 from "@/assets/pdf-results/r45.jpg";
import pr46 from "@/assets/pdf-results/r46.jpg";
import pr47 from "@/assets/pdf-results/r47.jpg";
import pr48 from "@/assets/pdf-results/r48.jpg";
import pr49 from "@/assets/pdf-results/r49.jpg";
import pr50 from "@/assets/pdf-results/r50.jpg";
import pr51 from "@/assets/pdf-results/r51.jpg";
import pr52 from "@/assets/pdf-results/r52.jpg";
import pr53 from "@/assets/pdf-results/r53.jpg";
import pr54 from "@/assets/pdf-results/r54.jpg";
import pr55 from "@/assets/pdf-results/r55.jpg";
import pr56 from "@/assets/pdf-results/r56.jpg";
import pr57 from "@/assets/pdf-results/r57.jpg";
import pr58 from "@/assets/pdf-results/r58.jpg";
import pr59 from "@/assets/pdf-results/r59.jpg";
import pr60 from "@/assets/pdf-results/r60.jpg";
import pr61 from "@/assets/pdf-results/r61.jpg";
import pr62 from "@/assets/pdf-results/r62.jpg";
import pr63 from "@/assets/pdf-results/r63.jpg";
import pr64 from "@/assets/pdf-results/r64.jpg";
import pr65 from "@/assets/pdf-results/r65.jpg";
import pr66 from "@/assets/pdf-results/r66.jpg";
import pr67 from "@/assets/pdf-results/r67.jpg";
import pr68 from "@/assets/pdf-results/r68.jpg";
import pr69 from "@/assets/pdf-results/r69.jpg";
import pr70 from "@/assets/pdf-results/r70.jpg";
import pr71 from "@/assets/pdf-results/r71.jpg";
import pr72 from "@/assets/pdf-results/r72.jpg";
import pr73 from "@/assets/pdf-results/r73.jpg";
import pr74 from "@/assets/pdf-results/r74.jpg";
import pr75 from "@/assets/pdf-results/r75.jpg";
import pr76 from "@/assets/pdf-results/r76.jpg";
import pr77 from "@/assets/pdf-results/r77.jpg";
import pr78 from "@/assets/pdf-results/r78.jpg";
import pr79 from "@/assets/pdf-results/r79.jpg";
import pr80 from "@/assets/pdf-results/r80.jpg";
import pr81 from "@/assets/pdf-results/r81.jpg";
import pr82 from "@/assets/pdf-results/r82.jpg";
import pr83 from "@/assets/pdf-results/r83.jpg";
import pr84 from "@/assets/pdf-results/r84.jpg";
import pr85 from "@/assets/pdf-results/r85.jpg";
import pr86 from "@/assets/pdf-results/r86.jpg";
import pr87 from "@/assets/pdf-results/r87.jpg";
import pr88 from "@/assets/pdf-results/r88.jpg";
import pr89 from "@/assets/pdf-results/r89.jpg";
import pr93 from "@/assets/pdf-results/r93.jpg";
import pr94 from "@/assets/pdf-results/r94.jpg";
import pr96 from "@/assets/pdf-results/r96.jpg";
import pr99 from "@/assets/pdf-results/r99.jpg";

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
          <div className="max-w-6xl mx-auto">
            <motion.div
              className="text-center mb-14"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center rounded-full border border-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white/65 bg-white/5 mb-4">
                Live Dashboard Proof
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
                Real Client Google Ads Results
              </h2>
              <p className="text-white/55 text-base max-w-xl mx-auto">
                Unedited screenshots directly from Google Ads Manager — actual numbers from active campaigns managed by Pervej.
              </p>
            </motion.div>

            <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
              {[
                client01, client02, client03, client04,
                pr01, pr13, pr18, pr22, pr29, pr30,
                pr31, pr32, pr33, pr34, pr35, pr36, pr37, pr38, pr39, pr40,
                pr41, pr42, pr43, pr44, pr45, pr46, pr47, pr48, pr49, pr50,
                pr51, pr52, pr53, pr54, pr55, pr56, pr57, pr58, pr59, pr60,
                pr61, pr62, pr63, pr64, pr65, pr66, pr67, pr68, pr69, pr70,
                pr71, pr72, pr73, pr74, pr75, pr76, pr77, pr78, pr79, pr80,
                pr81, pr82, pr83, pr84, pr85, pr86, pr87, pr88, pr89,
                pr93, pr94, pr96, pr99,
              ].map((src, i) => (
                <motion.div
                  key={i}
                  className="break-inside-avoid group relative overflow-hidden rounded-xl border border-white/10 hover:border-white/30 transition-all duration-300"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: Math.min(i * 0.03, 0.5) }}
                >
                  <img
                    src={src}
                    alt={`Client campaign result ${i + 1}`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </motion.div>
              ))}
            </div>

            <p className="text-center text-white/30 text-xs mt-10">
              Client identifiers are confidential. All numbers are from real, active Google Ads accounts.
            </p>
          </div>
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
