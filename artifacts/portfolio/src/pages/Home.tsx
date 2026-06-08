import React from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, TrendingUp, Target, Search, BarChart3 } from "lucide-react";
import portrait from "@/assets/pervej-portrait.png";
import result01 from "@/assets/results/result-01.png";
import result02 from "@/assets/results/result-02.jpg";
import result03 from "@/assets/results/result-03.jpg";
import result04 from "@/assets/results/result-04.jpg";
import result05 from "@/assets/results/result-05.jpg";
import { Button } from "@/components/ui/button";

/* Shared animation variants — defined once, reused everywhere */
const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.96 },
  show:   { opacity: 1, scale: 1, transition: { duration: 0.5 } },
};

export default function Home() {
  return (
    <div className="flex flex-col w-full bg-[#0b1020]">

      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-cta-mesh pt-10 pb-16 md:pt-24 md:pb-28">
        <div className="absolute inset-0 bg-dark-grid pointer-events-none" aria-hidden="true" />
        <div className="container mx-auto px-4 md:px-6 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-8 items-center">

            {/* Portrait — first in DOM so mobile shows it at top */}
            <motion.div
              className="order-1 lg:order-2 relative mx-auto w-full max-w-[220px] sm:max-w-[260px] lg:max-w-[280px] xl:max-w-[320px]"
              initial="hidden" animate="show" variants={scaleIn}
              style={{ transitionDelay: "0.1s" }}
            >
              <div className="absolute -inset-6 portrait-aura rounded-[2rem] -z-10 pointer-events-none" aria-hidden="true" />
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/10">
                <div className="absolute bottom-0 left-0 w-full h-1.5 flex z-20">
                  <div className="flex-1 bg-[var(--google-blue)]" />
                  <div className="flex-1 bg-[var(--google-red)]" />
                  <div className="flex-1 bg-[var(--google-yellow)]" />
                  <div className="flex-1 bg-[var(--google-green)]" />
                </div>
                <img src={portrait} alt="Pervej Mosharrof" className="w-full h-full object-cover object-center" />
              </div>

              {/* Floating stat */}
              <motion.div
                className="absolute bottom-4 left-3 sm:bottom-6 sm:left-6 bg-white/10 backdrop-blur-sm p-3 sm:p-4 rounded-xl border border-white/20 z-30"
                initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-[var(--google-blue)]/20 flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-[var(--google-blue)]" />
                  </div>
                  <div>
                    <div className="text-xl sm:text-2xl font-display font-bold text-white">3.4x</div>
                    <div className="text-[10px] sm:text-xs font-medium text-white/60 uppercase tracking-wider">Average ROAS</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Left text */}
            <motion.div
              className="order-2 lg:order-1 flex flex-col space-y-6 md:space-y-8 text-center lg:text-left items-center lg:items-start"
              initial="hidden" animate="show" variants={fadeUp}
            >
              <div className="space-y-4 md:space-y-5">
                <div className="inline-flex items-center rounded-full border border-white/20 px-3 py-1 text-xs font-semibold text-white/80 bg-white/10">
                  <span className="w-2 h-2 rounded-full bg-[var(--google-blue)] mr-2"></span>
                  Certified Google Ads Specialist
                </div>
                <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1]">
                  I Help Local Service Businesses Generate{" "}
                  <span className="text-[var(--google-blue)]">Consistent, High-Quality Leads</span>{" "}
                  With Google Ads.
                </h1>
                <p className="text-base md:text-xl text-white/60 max-w-[600px] leading-relaxed">
                  Stop wasting ad spend on generic campaigns. Get a data-driven strategy designed
                  specifically to acquire high-value customers for your service business.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                <Link href="/free-audit">
                  <Button size="lg" className="w-full sm:w-auto h-12 px-6 md:px-8 text-sm md:text-base font-semibold bg-[var(--google-blue)] hover:bg-[var(--google-blue)]/90 text-white shadow-lg shadow-blue-500/20">
                    Book a Free Strategy Call
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
                <Link href="/free-audit">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto h-12 px-6 md:px-8 text-sm md:text-base font-medium border-white/20 text-white hover:bg-white/10 hover:text-white bg-transparent">
                    Get a Free Ads Audit
                  </Button>
                </Link>
              </div>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 md:gap-4 text-xs md:text-sm font-medium text-white/50">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[var(--google-green)]" />
                  <span>No long-term contracts</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[var(--google-green)]" />
                  <span>Transparent reporting</span>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ── Why Campaigns Fail ── */}
      <section className="py-16 md:py-24 bg-[#0f1628] border-y border-white/5">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            className="text-center max-w-3xl mx-auto mb-10 md:mb-16"
            initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}
          >
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white mb-3 md:mb-4">
              Why Most Google Ads Campaigns Fail
            </h2>
            <p className="text-base md:text-lg text-white/50">
              Many service businesses burn through thousands of dollars before realizing their campaigns are fundamentally flawed.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {[
              { title: "Broad Keyword Targeting",    desc: "Bidding on generic terms that attract unqualified clicks instead of high-intent searchers ready to buy.", icon: Target },
              { title: "Poor Conversion Tracking",   desc: "Flying blind without knowing exactly which keywords and ads are actually generating leads or sales.", icon: BarChart3 },
              { title: "Unoptimized Landing Pages",  desc: "Sending expensive traffic to a confusing homepage instead of a focused, high-converting landing page.", icon: Search },
              { title: "Ignoring Negative Keywords", desc: "Wasting budget on irrelevant searches because negative keyword lists aren't actively managed.", icon: CheckCircle2 },
              { title: "Weak Ad Copy",               desc: "Using generic messaging that fails to stand out from competitors or address the customer's specific pain points.", icon: Search },
              { title: "Set It and Forget It",       desc: "Treating Google Ads as a passive channel rather than actively testing, optimizing, and scaling weekly.", icon: TrendingUp },
            ].map((problem, i) => (
              <div key={i} className="h-full bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/[0.08] hover:border-white/20 transition-colors card-lift">
                <div className="w-10 h-10 rounded-lg bg-[var(--google-red)]/15 flex items-center justify-center mb-4">
                  <problem.icon className="w-5 h-5 text-[var(--google-red)]" />
                </div>
                <h3 className="font-display text-lg font-semibold mb-2 text-white">{problem.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{problem.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Framework ── */}
      <section className="py-16 md:py-24 bg-[#0b1020]">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            className="text-center max-w-3xl mx-auto mb-12 md:mb-20"
            initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}
          >
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white mb-3 md:mb-4">
              A Proven Framework for Growth
            </h2>
            <p className="text-base md:text-lg text-white/50">
              My 4-step methodology turns unpredictable ad spend into a reliable customer acquisition machine.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {[
              { step: "01", title: "Audit & Strategy",  desc: "Deep dive into your account, competitors, and market to identify wasted spend and new opportunities.", color: "var(--google-blue)" },
              { step: "02", title: "Precise Setup",     desc: "Restructuring campaigns with hyper-relevant ad groups, exact match keywords, and compelling copy.", color: "var(--google-red)" },
              { step: "03", title: "Flawless Tracking", desc: "Implementing rigorous conversion tracking so every dollar is measured and attributed correctly.", color: "var(--google-yellow)" },
              { step: "04", title: "Optimize & Scale", desc: "Continuous A/B testing, bid adjustments, and scaling the winners to maximize your ROAS.", color: "var(--google-green)" },
            ].map((step, i) => (
              <div key={i} className="relative flex flex-col">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center font-display text-2xl font-bold text-white mb-6 shadow-lg" style={{ backgroundColor: step.color }}>
                  {step.step}
                </div>
                <h3 className="font-display text-xl font-semibold mb-3 text-white">{step.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{step.desc}</p>
                {i < 3 && <div className="hidden lg:block absolute top-8 left-20 right-0 h-[2px] bg-white/10 -z-10" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Numbers ── */}
      <section className="py-16 md:py-24 bg-[#0f1628] border-y border-white/5">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            className="text-center max-w-3xl mx-auto mb-10 md:mb-16"
            initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}
          >
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white mb-3 md:mb-4">
              Numbers That Speak for Themselves
            </h2>
            <p className="text-white/50 text-base md:text-lg">
              Delivering measurable impact for service businesses across multiple industries.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {[
              { stat: "$12M+", label: "Ad Spend Managed",  color: "var(--google-blue)" },
              { stat: "3.4x",  label: "Average ROAS",      color: "var(--google-red)" },
              { stat: "200+",  label: "Campaigns Launched", color: "var(--google-yellow)" },
              { stat: "45%",   label: "Avg. CPL Reduction", color: "var(--google-green)" },
            ].map((item, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-8 text-center hover:bg-white/[0.08] hover:border-white/20 transition-colors">
                <div className="w-3 h-3 rounded-full mx-auto mb-4" style={{ backgroundColor: item.color }} />
                <div className="font-display text-4xl md:text-5xl font-bold text-white mb-2">{item.stat}</div>
                <div className="text-sm font-medium text-white/50 uppercase tracking-wider">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Portfolio / Real Results ── */}
      <section className="py-16 md:py-24 bg-[#0b1020]">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            className="text-center max-w-3xl mx-auto mb-10 md:mb-16"
            initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}
          >
            <div className="inline-flex items-center rounded-full border border-white/20 px-3 py-1 text-xs font-semibold text-white/70 bg-white/10 mb-4">
              <span className="w-2 h-2 rounded-full bg-[var(--google-green)] mr-2"></span>
              Live Account Snapshots
            </div>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white mb-3 md:mb-4">
              Real Results From Real Campaigns
            </h2>
            <p className="text-base md:text-lg text-white/50">
              Direct screenshots from Google Ads accounts I've personally managed — clicks, conversions, and spend that speak for themselves.
            </p>
          </motion.div>

          {(() => {
            const items = [
              { src: result02, title: "Enterprise Search Account",       metrics: ["233K Clicks", "35.2M Impressions", "$94.2K Managed"],    accent: "var(--google-blue)" },
              { src: result01, title: "High-Volume Lead Campaign",       metrics: ["52.3K Clicks", "6.1M Impressions", "£37.1K Managed"],    accent: "var(--google-red)" },
              { src: result04, title: "Long-Term Performance Account",   metrics: ["23.4K Clicks", "1.8K Conversions", "$3.96 Avg. CPC"],    accent: "var(--google-yellow)" },
              { src: result03, title: "Conversion-Focused Optimization", metrics: ["29% Conv. Rate", "96 Conversions", "$27.21 Cost/Conv."], accent: "var(--google-green)" },
              { src: result05, title: "Lean Local Service Campaign",     metrics: ["101 Clicks", "1 Conversion", "$36.45 Daily Budget"],     accent: "var(--google-blue)" },
            ];
            return (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {items.map((item, i) => (
                  <div key={i} className={`h-full overflow-hidden bg-white/5 border border-white/10 rounded-xl hover:bg-white/[0.08] hover:border-white/20 transition-colors card-lift ${i === 0 ? "md:col-span-2 lg:col-span-2" : ""}`}>
                    <div className="relative aspect-[16/9] bg-white/5 overflow-hidden border-b border-white/10">
                      <img src={item.src} alt={item.title} className="w-full h-full object-cover object-top" loading="lazy" />
                      <div className="absolute top-0 left-0 w-full h-1" style={{ backgroundColor: item.accent }} />
                    </div>
                    <div className="p-5">
                      <h3 className="font-display text-base font-semibold text-white mb-3">{item.title}</h3>
                      <div className="flex flex-wrap gap-2">
                        {item.metrics.map((m, mi) => (
                          <span key={mi} className="inline-flex items-center text-xs font-medium px-2.5 py-1 rounded-full bg-white/10 text-white/70">{m}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            );
          })()}

          <p className="text-center text-xs text-white/30 mt-8 max-w-2xl mx-auto">
            Account names, client identifiers, and sensitive details are intentionally hidden to protect client confidentiality.
          </p>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="py-16 md:py-24 bg-[#0f1628] border-t border-white/5">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            className="bg-cta-mesh text-white rounded-2xl md:rounded-3xl p-8 md:p-16 text-center max-w-4xl mx-auto relative overflow-hidden border border-white/10"
            initial="hidden" whileInView="show" viewport={{ once: true }} variants={scaleIn}
          >
            <div className="absolute top-0 left-0 w-full h-1.5 flex">
              <div className="flex-1 bg-[var(--google-blue)]" />
              <div className="flex-1 bg-[var(--google-red)]" />
              <div className="flex-1 bg-[var(--google-yellow)]" />
              <div className="flex-1 bg-[var(--google-green)]" />
            </div>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight mb-4 md:mb-6">
              Ready to Scale Your Lead Generation?
            </h2>
            <p className="text-base md:text-lg text-white/70 max-w-2xl mx-auto mb-8 md:mb-10">
              Book a free strategy call today. We'll analyze your current approach, identify missed opportunities, and map out a custom plan for your business. No obligations.
            </p>
            <Link href="/free-audit">
              <Button size="lg" className="w-full sm:w-auto h-12 md:h-14 px-8 text-sm md:text-base font-semibold bg-[var(--google-blue)] hover:bg-[var(--google-blue)]/90 text-white shadow-lg shadow-blue-500/20">
                Book a Free Strategy Call
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
