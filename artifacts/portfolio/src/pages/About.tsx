import React from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Award, Wrench, CheckCircle2, ArrowRight } from "lucide-react";
import portrait from "@/assets/pervej-portrait.png";
import { Button } from "@/components/ui/button";
import { BrandBar } from "@/components/ui/BrandBar";

export default function About() {
  const certifications = [
    "Google Ads Search Certification",
    "Google Ads Display Certification",
    "Google Ads Video Certification",
    "Google Ads Shopping Certification",
    "Google Ads Measurement Certification"
  ];

  const tools = [
    "Google Ads",
    "Google Analytics 4 (GA4)",
    "Google Tag Manager",
    "Looker Studio",
    "Hotjar",
    "Unbounce"
  ];

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="bg-gray-50 py-20 border-b">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <motion.h1 
              className="font-display text-4xl md:text-5xl font-bold tracking-tight text-foreground"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              Hi, I'm Pervej.
            </motion.h1>
            <motion.p 
              className="text-lg md:text-xl text-muted-foreground leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              I help local service businesses stop wasting ad spend and start generating highly-qualified, consistent leads.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start max-w-6xl mx-auto">
            {/* Image Column */}
            <motion.div 
              className="lg:col-span-5 lg:sticky lg:top-24"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative rounded-2xl overflow-hidden shadow-xl bg-muted">
                <div className="absolute top-0 left-0 w-full h-1.5 flex z-20">
                  <div className="flex-1 bg-[var(--google-blue)]" />
                  <div className="flex-1 bg-[var(--google-red)]" />
                  <div className="flex-1 bg-[var(--google-yellow)]" />
                  <div className="flex-1 bg-[var(--google-green)]" />
                </div>
                <img 
                  src={portrait} 
                  alt="Pervej Mosharrof" 
                  className="w-full h-auto aspect-[4/5] object-cover object-center"
                />
              </div>
            </motion.div>

            {/* Text Column */}
            <motion.div 
              className="lg:col-span-7 space-y-12"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="space-y-6 prose prose-lg prose-gray max-w-none">
                <h2 className="font-display text-3xl font-bold text-foreground">My Story</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Early in my career, I noticed a frustrating pattern. Brilliant local service businesses—companies that did phenomenal work for their clients—were struggling to grow because they were being burned by generic marketing agencies.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  These agencies would set up broad, untargeted Google Ads campaigns, take their retainer, and watch as their clients' budgets were drained by irrelevant clicks. The businesses were getting traffic, but no phone calls. Clicks, but no booked appointments.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  I realized that the service industry didn't need more traffic. They needed <strong className="font-semibold text-foreground">intent-driven leads</strong>. They needed campaigns structured with surgical precision, backed by flawless conversion tracking.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  That's why I specialize exclusively in Google Ads for service-based businesses. By focusing deeply on one platform and one business model, I've developed a repeatable framework that consistently lowers cost-per-lead and maximizes ROAS.
                </p>
              </div>

              {/* Certifications & Tools Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-border">
                {/* Certifications */}
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[var(--google-blue)]/10 flex items-center justify-center">
                      <Award className="w-5 h-5 text-[var(--google-blue)]" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-foreground">Certifications</h3>
                  </div>
                  <ul className="space-y-3">
                    {certifications.map((cert, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 mt-0.5 shrink-0 text-[var(--google-blue)]" />
                        <span className="text-muted-foreground text-sm font-medium">{cert}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tools */}
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[var(--google-green)]/10 flex items-center justify-center">
                      <Wrench className="w-5 h-5 text-[var(--google-green)]" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-foreground">Tech Stack</h3>
                  </div>
                  <ul className="space-y-3">
                    {tools.map((tool, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 mt-0.5 shrink-0 text-[var(--google-green)]" />
                        <span className="text-muted-foreground text-sm font-medium">{tool}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Values */}
              <div className="pt-8 border-t border-border space-y-6">
                <h3 className="font-display text-2xl font-bold text-foreground">My Approach</h3>
                <div className="grid gap-6">
                  <div className="bg-gray-50 p-6 rounded-xl border">
                    <h4 className="font-bold text-foreground mb-2 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[var(--google-red)] inline-block"></span>
                      Radical Transparency
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      I don't hide behind vanity metrics like impressions or click-through rates. We focus strictly on cost-per-acquisition (CPA) and return on ad spend (ROAS). If a campaign isn't working, I'll tell you immediately and explain exactly how we're pivoting.
                    </p>
                  </div>
                  <div className="bg-gray-50 p-6 rounded-xl border">
                    <h4 className="font-bold text-foreground mb-2 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[var(--google-yellow)] inline-block"></span>
                      Data-Driven, Not Guesswork
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Every decision is backed by hard data. We implement exhaustive tracking before spending a single dollar, ensuring we can attribute every lead back to specific keywords and ad copy.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="pt-6">
                <Link href="/contact">
                  <Button size="lg" className="h-14 px-8 text-base font-medium shadow-md">
                    Get in Touch
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
              </div>

            </motion.div>
          </div>
        </div>
      </section>
      <BrandBar />
    </div>
  );
}
