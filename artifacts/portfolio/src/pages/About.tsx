import React from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Award, Wrench, CheckCircle2, ArrowRight, FileText, Download } from "lucide-react";
import portrait from "@/assets/pervej-portrait.png";
import { Button } from "@/components/ui/button";

export default function About() {
  const certifications = [
    "Google Ads Search Certification",
    "Google Ads Display Certification",
    "Google Ads Video Certification",
    "Google Ads Shopping Certification",
    "Google Ads Measurement Certification",
  ];

  const tools = [
    "Google Ads",
    "Google Analytics 4 (GA4)",
    "Google Tag Manager",
    "Looker Studio",
    "Hotjar",
    "Unbounce",
  ];

  return (
    <div className="flex flex-col w-full bg-[#0b1020]">

      {/* Hero */}
      <section className="bg-cta-mesh py-20 border-b border-white/10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <motion.h1
              className="font-display text-4xl md:text-5xl font-bold tracking-tight text-white"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            >
              Hi, I'm Pervej.
            </motion.h1>
            <motion.p
              className="text-lg md:text-xl text-white/60 leading-relaxed"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}
            >
              I help local service businesses stop wasting ad spend and start generating highly-qualified, consistent leads.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 bg-[#0b1020]">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start max-w-6xl mx-auto">

            {/* Portrait */}
            <motion.div
              className="lg:col-span-5 lg:sticky lg:top-24"
              initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.6 }}
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/10">
                <div className="absolute top-0 left-0 w-full h-1.5 flex z-20">
                  <div className="flex-1 bg-[var(--google-blue)]" />
                  <div className="flex-1 bg-[var(--google-red)]" />
                  <div className="flex-1 bg-[var(--google-yellow)]" />
                  <div className="flex-1 bg-[var(--google-green)]" />
                </div>
                <img src={portrait} alt="Pervej Mosharrof" className="w-full h-auto aspect-[4/5] object-cover object-center" />
              </div>
            </motion.div>

            {/* Text */}
            <motion.div
              className="lg:col-span-7 space-y-12"
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="space-y-6">
                <h2 className="font-display text-3xl font-bold text-white">My Story</h2>
                <p className="text-white/60 leading-relaxed">
                  Early in my career, I noticed a frustrating pattern. Brilliant local service businesses—companies that did phenomenal work for their clients—were struggling to grow because they were being burned by generic marketing agencies.
                </p>
                <p className="text-white/60 leading-relaxed">
                  These agencies would set up broad, untargeted Google Ads campaigns, take their retainer, and watch as their clients' budgets were drained by irrelevant clicks. The businesses were getting traffic, but no phone calls. Clicks, but no booked appointments.
                </p>
                <p className="text-white/60 leading-relaxed">
                  I realized that the service industry didn't need more traffic. They needed <strong className="font-semibold text-white">intent-driven leads</strong>. They needed campaigns structured with surgical precision, backed by flawless conversion tracking.
                </p>
                <p className="text-white/60 leading-relaxed">
                  That's why I specialize exclusively in Google Ads for service-based businesses. By focusing deeply on one platform and one business model, I've developed a repeatable framework that consistently lowers cost-per-lead and maximizes ROAS.
                </p>
              </div>

              {/* Certs & Tools */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-white/10">
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[var(--google-blue)]/15 flex items-center justify-center">
                      <Award className="w-5 h-5 text-[var(--google-blue)]" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-white">Certifications</h3>
                  </div>
                  <ul className="space-y-3">
                    {certifications.map((cert, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 mt-0.5 shrink-0 text-[var(--google-blue)]" />
                        <span className="text-white/60 text-sm font-medium">{cert}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[var(--google-green)]/15 flex items-center justify-center">
                      <Wrench className="w-5 h-5 text-[var(--google-green)]" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-white">Tech Stack</h3>
                  </div>
                  <ul className="space-y-3">
                    {tools.map((tool, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 mt-0.5 shrink-0 text-[var(--google-green)]" />
                        <span className="text-white/60 text-sm font-medium">{tool}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Approach */}
              <div className="pt-8 border-t border-white/10 space-y-6">
                <h3 className="font-display text-2xl font-bold text-white">My Approach</h3>
                <div className="grid gap-6">
                  <div className="bg-white/5 p-6 rounded-xl border border-white/10">
                    <h4 className="font-bold text-white mb-2 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[var(--google-red)] inline-block"></span>
                      Radical Transparency
                    </h4>
                    <p className="text-sm text-white/50 leading-relaxed">
                      I don't hide behind vanity metrics like impressions or click-through rates. We focus strictly on cost-per-acquisition (CPA) and return on ad spend (ROAS). If a campaign isn't working, I'll tell you immediately and explain exactly how we're pivoting.
                    </p>
                  </div>
                  <div className="bg-white/5 p-6 rounded-xl border border-white/10">
                    <h4 className="font-bold text-white mb-2 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[var(--google-yellow)] inline-block"></span>
                      Data-Driven, Not Guesswork
                    </h4>
                    <p className="text-sm text-white/50 leading-relaxed">
                      Every decision is backed by hard data. We implement exhaustive tracking before spending a single dollar, ensuring we can attribute every lead back to specific keywords and ad copy.
                    </p>
                  </div>
                </div>
              </div>

              {/* Work Samples */}
              <div className="pt-8 border-t border-white/10 space-y-6">
                <div>
                  <h3 className="font-display text-2xl font-bold text-white mb-1">Real Client Deliverables</h3>
                  <p className="text-sm text-white/40">Download actual work samples from live client campaigns — no watermarks, no fluff.</p>
                </div>
                <div className="grid gap-4">
                  {[
                    {
                      title: "Google Ads Search Campaign Setup",
                      desc: "Full campaign structure, ad groups, bidding strategy, and settings configured for a live client account.",
                      file: "/sample-campaign-setup.pdf",
                      color: "var(--google-blue)",
                    },
                    {
                      title: "Keyword Research & Ad Copy",
                      desc: "Complete keyword list with match types plus all headlines and descriptions written for a car detailing business.",
                      file: "/sample-keyword-ad-copy.pdf",
                      color: "var(--google-red)",
                    },
                    {
                      title: "Conversion Tracking Setup Guide",
                      desc: "Step-by-step GTM and GA4 conversion tracking configuration delivered to a real client.",
                      file: "/sample-conversion-tracking.pdf",
                      color: "var(--google-green)",
                    },
                  ].map((sample, i) => (
                    <a
                      key={i}
                      href={sample.file}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-4 p-5 bg-white/5 border border-white/10 rounded-xl hover:bg-white/[0.09] hover:border-white/25 transition-colors group"
                    >
                      <div className="w-11 h-11 rounded-lg flex items-center justify-center shrink-0 mt-0.5" style={{ backgroundColor: `${sample.color}20` }}>
                        <FileText className="w-5 h-5" style={{ color: sample.color }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-white text-sm mb-1">{sample.title}</h4>
                        <p className="text-xs text-white/40 leading-relaxed">{sample.desc}</p>
                      </div>
                      <div className="shrink-0 flex items-center gap-1 text-xs font-medium text-white/40 group-hover:text-white/70 transition-colors mt-1">
                        <Download className="w-4 h-4" />
                        <span>PDF</span>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              <div className="pt-6">
                <Link href="/contact">
                  <Button size="lg" className="h-14 px-8 text-base font-semibold bg-[var(--google-blue)] hover:bg-[var(--google-blue)]/90 text-white shadow-lg shadow-blue-500/20">
                    Get in Touch
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
