import React from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import {
  Award, CheckCircle2, ArrowRight, FileText, Download,
  AlertCircle, Search, BarChart3, Rocket, TrendingUp, Settings2,
  CalendarCheck, MessageSquare
} from "lucide-react";
import portrait from "@/assets/pervej-portrait-opt.jpg";
import { Button } from "@/components/ui/button";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.55, delay },
});

export default function About() {
  const certifications = [
    "Google Ads Search Certification",
    "Google Ads Display Certification",
    "Google Ads Video Certification",
    "Google Ads Shopping Certification",
    "Google Ads Measurement Certification",
  ];

  const whyMe = [
    "Conversion-focused campaign setup from day one",
    "Accurate conversion tracking via GTM & GA4",
    "Landing page optimization insights included",
    "Ongoing campaign optimization every week",
    "Clear reporting and proactive communication",
  ];

  const problems = [
    { icon: BarChart3, text: "High ad spend but very few leads" },
    { icon: AlertCircle, text: "Broken or missing conversion tracking" },
    { icon: TrendingUp, text: "Low-quality leads that don't convert" },
    { icon: Settings2, text: "Poorly structured campaign & ad groups" },
    { icon: Rocket, text: "Landing pages that don't drive action" },
  ];

  const process = [
    { num: "01", icon: Search, title: "Business & Competitor Research", desc: "Deep-dive into your market, competitors, and ideal customer profile to identify the highest-value keyword opportunities." },
    { num: "02", icon: Settings2, title: "Campaign Strategy", desc: "Build a tailored campaign structure with tight ad groups, match types, and bidding strategies designed for lead generation." },
    { num: "03", icon: BarChart3, title: "Conversion Tracking Setup", desc: "Full GTM and GA4 configuration so every call, form fill, and appointment is tracked back to exact keywords." },
    { num: "04", icon: Rocket, title: "Campaign Launch", desc: "Deploy campaigns with quality score optimization, ad extensions, and audience layers from the very first day." },
    { num: "05", icon: TrendingUp, title: "Optimization & Scaling", desc: "Weekly bid adjustments, negative keyword pruning, and A/B testing to continuously lower cost-per-lead and scale results." },
  ];

  const quickFacts = [
    { label: "Role", value: "Google Ads Specialist" },
    { label: "Focus", value: "Local Service Businesses" },
    { label: "Certifications", value: "5 Google Ads Certified" },
    { label: "Tracking", value: "GTM + GA4 Expert" },
    { label: "Projects", value: "Multiple Campaign Setups" },
    { label: "Goal", value: "More Leads, Lower CPA" },
  ];

  const caseStudies = [
    {
      title: "Google Ads Search Campaign Setup",
      tag: "Campaign Structure",
      color: "var(--google-blue)",
      desc: "Full campaign build for a local service business — targeting, bidding, ad groups, and ad copy.",
    },
    {
      title: "Conversion Tracking Implementation",
      tag: "GTM + GA4",
      color: "var(--google-green)",
      desc: "End-to-end tracking setup that attributed every lead to the exact keyword that drove it.",
    },
    {
      title: "Local Lead Generation Campaign",
      tag: "Lead Generation",
      color: "var(--google-red)",
      desc: "Optimized campaign for a home-services client that reduced cost-per-lead by over 40%.",
    },
  ];

  return (
    <div className="flex flex-col w-full bg-[#0f172a]">

      {/* Hero */}
      <section className="bg-cta-mesh py-20 border-b border-white/10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center space-y-5">
            <motion.p
              className="text-sm font-semibold uppercase tracking-widest text-[var(--google-blue)]"
              {...fadeUp(0)}
            >
              Google Ads Specialist
            </motion.p>
            <motion.h1
              className="font-display text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight"
              {...fadeUp(0.08)}
            >
              I Help Local Service Businesses Generate More Calls, Leads &amp; Booked Appointments
            </motion.h1>
            <motion.p
              className="text-lg text-white/60 leading-relaxed"
              {...fadeUp(0.16)}
            >
              Through strategically managed Google Ads campaigns that are built to convert — not just get clicks.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Portrait + Story */}
      <section className="py-24 bg-[#0f172a]">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start max-w-6xl mx-auto">

            {/* Portrait + Quick Facts */}
            <motion.div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6" {...fadeUp(0)}>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/10">
                <div className="absolute top-0 left-0 w-full h-1.5 flex z-20">
                  <div className="flex-1 bg-[var(--google-blue)]" />
                  <div className="flex-1 bg-[var(--google-red)]" />
                  <div className="flex-1 bg-[var(--google-yellow)]" />
                  <div className="flex-1 bg-[var(--google-green)]" />
                </div>
                <img src={portrait} alt="Pervej Mosharrof" className="w-full h-auto aspect-[4/5] object-cover object-center" />
              </div>

              {/* Quick Facts */}
              <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-6 space-y-3">
                <h3 className="font-display text-sm font-bold uppercase tracking-widest text-white/55 mb-4">Quick Facts</h3>
                {quickFacts.map((f, i) => (
                  <div key={i} className="flex items-center justify-between gap-4">
                    <span className="text-xs text-white/55">{f.label}</span>
                    <span className="text-xs font-semibold text-white text-right">{f.value}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right Column */}
            <div className="lg:col-span-7 space-y-14">

              {/* Story */}
              <motion.div className="space-y-5" {...fadeUp(0.1)}>
                <h2 className="font-display text-3xl font-bold text-white">Hi, I'm Pervej Mosharrof.</h2>
                <p className="text-white/60 leading-relaxed">
                  I help local service businesses generate more qualified leads through strategic Google Ads campaigns and accurate conversion tracking.
                </p>
                <p className="text-white/60 leading-relaxed">
                  Many businesses assume they have a lead generation problem. In reality, they often have a <strong className="text-white">marketing problem</strong>.
                </p>
                <p className="text-white/60 leading-relaxed">
                  They invest in Google Ads, attract traffic, and spend money consistently — but struggle to turn that traffic into actual customers. Poor targeting, irrelevant clicks, weak tracking, and inefficient campaign structures drain budgets without producing meaningful business growth.
                </p>
                <p className="text-white/60 leading-relaxed font-medium text-white/80">
                  That's where I come in.
                </p>

                <div className="pt-2 space-y-3">
                  <h3 className="font-display text-lg font-bold text-white">My Focus</h3>
                  <p className="text-white/60 leading-relaxed">
                    I specialize in helping local service businesses turn Google Ads into a predictable and measurable lead generation channel. My goal isn't simply to drive more clicks — it's to generate qualified leads from people who are actively searching for the services you offer.
                  </p>
                  <ul className="space-y-2 pt-1">
                    {["Strategic keyword targeting", "Accurate conversion tracking", "Data-driven optimization", "Lead-focused campaign structures", "Continuous performance improvement"].map((item, i) => (
                      <li key={i} className="flex items-center gap-2.5">
                        <CheckCircle2 className="w-4 h-4 shrink-0 text-[var(--google-green)]" />
                        <span className="text-sm text-white/70">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 space-y-3">
                  <h3 className="font-display text-lg font-bold text-white">Why Conversion Tracking Matters</h3>
                  <p className="text-white/60 leading-relaxed">
                    Running ads without proper tracking is like driving with your eyes closed. Without reliable data, it's impossible to know which keywords generate leads, which campaigns drive calls, or where your budget is actually producing results.
                  </p>
                  <p className="text-white/60 leading-relaxed">
                    That's why I place a strong emphasis on accurate tracking and measurement before making any optimization decisions. <strong className="text-white">Better data leads to better decisions. Better decisions lead to better results.</strong>
                  </p>
                </div>

                <div className="pt-2 space-y-3">
                  <h3 className="font-display text-lg font-bold text-white">My Approach</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
                    {[
                      { title: "Transparency", desc: "You'll always know where your budget is being spent and what results it generates.", color: "var(--google-blue)" },
                      { title: "Strategy", desc: "Every decision is guided by data, not assumptions.", color: "var(--google-yellow)" },
                      { title: "Results", desc: "Generate more qualified leads and help your business grow.", color: "var(--google-green)" },
                    ].map((p, i) => (
                      <div key={i} className="p-4 bg-white/[0.04] border border-white/10 rounded-xl">
                        <div className="w-2 h-2 rounded-full mb-2" style={{ backgroundColor: p.color }} />
                        <h4 className="font-bold text-white text-sm mb-1">{p.title}</h4>
                        <p className="text-xs text-white/65 leading-relaxed">{p.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <p className="text-white/60 leading-relaxed italic">
                    Clicks don't grow businesses. <strong className="text-white not-italic">Qualified leads do.</strong>
                  </p>
                </div>
              </motion.div>

              {/* Why Work With Me */}
              <motion.div className="pt-10 border-t border-white/10 space-y-6" {...fadeUp(0.1)}>
                <h2 className="font-display text-2xl font-bold text-white">Why Businesses Choose Me</h2>
                <ul className="space-y-3">
                  {whyMe.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 mt-0.5 shrink-0 text-[var(--google-green)]" />
                      <span className="text-white/70 text-sm leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Problems I Solve */}
              <motion.div className="pt-10 border-t border-white/10 space-y-6" {...fadeUp(0.1)}>
                <div>
                  <h2 className="font-display text-2xl font-bold text-white mb-1">Problems I Help Solve</h2>
                  <p className="text-sm text-white/55">Businesses don't buy skills — they buy solutions to these exact problems.</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {problems.map(({ icon: Icon, text }, i) => (
                    <div key={i} className="flex items-center gap-3 p-4 bg-white/[0.04] border border-white/10 rounded-xl">
                      <div className="w-9 h-9 rounded-lg bg-[var(--google-red)]/10 flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4 text-[var(--google-red)]" />
                      </div>
                      <span className="text-sm text-white/70 leading-snug">{text}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Certifications */}
              <motion.div className="pt-10 border-t border-white/10 space-y-6" {...fadeUp(0.1)}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[var(--google-blue)]/15 flex items-center justify-center">
                    <Award className="w-5 h-5 text-[var(--google-blue)]" />
                  </div>
                  <h2 className="font-display text-2xl font-bold text-white">Google Ads Certifications</h2>
                </div>
                <ul className="space-y-3">
                  {certifications.map((cert, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 shrink-0 text-[var(--google-blue)]" />
                      <span className="text-white/70 text-sm font-medium">{cert}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Work Samples */}
              <motion.div className="pt-10 border-t border-white/10 space-y-5" {...fadeUp(0.1)}>
                <div>
                  <h2 className="font-display text-2xl font-bold text-white mb-1">Real Client Deliverables</h2>
                  <p className="text-sm text-white/55">Download actual work samples from live client campaigns — no watermarks, no fluff.</p>
                </div>
                <div className="grid gap-3">
                  {[
                    { title: "Google Ads Search Campaign Setup", desc: "Full campaign structure, ad groups, bidding strategy, and settings for a live account.", file: "/sample-campaign-setup.pdf", color: "var(--google-blue)" },
                    { title: "Keyword Research & Ad Copy", desc: "Complete keyword list with match types plus all headlines and descriptions for a car detailing business.", file: "/sample-keyword-ad-copy.pdf", color: "var(--google-red)" },
                    { title: "Conversion Tracking Setup Guide", desc: "Step-by-step GTM and GA4 conversion tracking configuration delivered to a real client.", file: "/sample-conversion-tracking.pdf", color: "var(--google-green)" },
                  ].map((sample, i) => (
                    <a key={i} href={sample.file} target="_blank" rel="noopener noreferrer"
                      className="flex items-start gap-4 p-5 bg-white/5 border border-white/10 rounded-xl hover:bg-white/[0.09] hover:border-white/25 transition-colors group">
                      <div className="w-11 h-11 rounded-lg flex items-center justify-center shrink-0 mt-0.5" style={{ backgroundColor: `${sample.color}20` }}>
                        <FileText className="w-5 h-5" style={{ color: sample.color }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-white text-sm mb-1">{sample.title}</h4>
                        <p className="text-xs text-white/55 leading-relaxed">{sample.desc}</p>
                      </div>
                      <div className="shrink-0 flex items-center gap-1 text-xs font-medium text-white/55 group-hover:text-white/70 transition-colors mt-1">
                        <Download className="w-4 h-4" />
                        <span>PDF</span>
                      </div>
                    </a>
                  ))}
                </div>
              </motion.div>

            </div>
          </div>
        </div>
      </section>

      {/* My Process */}
      <section className="py-24 bg-[#111827] border-t border-white/10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <motion.div className="text-center mb-14 space-y-3" {...fadeUp(0)}>
              <p className="text-sm font-semibold uppercase tracking-widest text-[var(--google-blue)]">How I Work</p>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-white">My Process</h2>
              <p className="text-white/65 max-w-xl mx-auto text-base">A proven 5-step framework that takes your campaign from zero to measurable results.</p>
            </motion.div>

            <div className="relative">
              <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-[var(--google-blue)]/60 via-[var(--google-blue)]/20 to-transparent hidden md:block" />
              <div className="space-y-6">
                {process.map(({ num, icon: Icon, title, desc }, i) => (
                  <motion.div key={i} className="flex gap-6 items-start" {...fadeUp(i * 0.08)}>
                    <div className="relative shrink-0 w-12 h-12 rounded-full bg-[var(--google-blue)]/15 border border-[var(--google-blue)]/30 flex items-center justify-center z-10">
                      <Icon className="w-5 h-5 text-[var(--google-blue)]" />
                    </div>
                    <div className="flex-1 bg-white/[0.04] border border-white/10 rounded-2xl p-6">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-xs font-bold text-[var(--google-blue)] uppercase tracking-widest">{num}</span>
                        <h3 className="font-display text-lg font-bold text-white">{title}</h3>
                      </div>
                      <p className="text-sm text-white/65 leading-relaxed">{desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Study Preview */}
      <section className="py-24 bg-[#0f172a] border-t border-white/10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-5xl mx-auto">
            <motion.div className="text-center mb-12 space-y-3" {...fadeUp(0)}>
              <p className="text-sm font-semibold uppercase tracking-widest text-[var(--google-blue)]">Portfolio</p>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-white">Recent Projects</h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {caseStudies.map((cs, i) => (
                <motion.div key={i} className="bg-white/[0.04] border border-white/10 rounded-2xl p-6 flex flex-col gap-4 hover:border-white/20 transition-colors" {...fadeUp(i * 0.08)}>
                  <div>
                    <span className="inline-block px-2.5 py-1 rounded-full text-xs font-semibold mb-3" style={{ backgroundColor: `${cs.color}18`, color: cs.color }}>{cs.tag}</span>
                    <h3 className="font-display text-base font-bold text-white leading-snug mb-2">{cs.title}</h3>
                    <p className="text-xs text-white/65 leading-relaxed">{cs.desc}</p>
                  </div>
                  <Link href="/case-studies" className="mt-auto flex items-center gap-1.5 text-xs font-semibold text-[var(--google-blue)] hover:text-white transition-colors">
                    View Case Study <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-cta-mesh border-t border-white/10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-2xl mx-auto text-center space-y-6">
            <motion.h2 className="font-display text-3xl md:text-4xl font-bold text-white" {...fadeUp(0)}>
              Ready to Generate More Leads?
            </motion.h2>
            <motion.p className="text-white/60 text-lg leading-relaxed" {...fadeUp(0.08)}>
              If you're looking for a Google Ads specialist who focuses on lead generation and measurable results, let's discuss your project.
            </motion.p>
            <motion.div className="flex flex-col sm:flex-row gap-4 justify-center pt-2" {...fadeUp(0.16)}>
              <a href="https://calendly.com/pervejmosharrof626/new-meeting" target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="h-14 px-8 text-base font-semibold bg-[var(--google-blue)] hover:bg-[var(--google-blue)]/90 text-white shadow-lg shadow-blue-500/20 w-full sm:w-auto">
                  <CalendarCheck className="mr-2 w-5 h-5" />
                  Book a Free Consultation
                </Button>
              </a>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="h-14 px-8 text-base font-semibold border-white/20 text-white hover:bg-white/10 w-full sm:w-auto">
                  <MessageSquare className="mr-2 w-5 h-5" />
                  Contact Me
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

    </div>
  );
}
