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
import { Card, CardContent } from "@/components/ui/card";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white bg-hero-mesh pt-20 pb-24 md:pt-32 md:pb-32">
        {/* Subtle grid pattern, masked toward center */}
        <div className="absolute inset-0 bg-grid-soft pointer-events-none" aria-hidden="true" />
        <div className="container mx-auto px-4 md:px-6 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            <motion.div 
              className="flex flex-col space-y-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="space-y-4">
                <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground">
                  <span className="w-2 h-2 rounded-full bg-[var(--google-blue)] mr-2"></span>
                  Certified Google Ads Specialist
                </div>
                <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-[1.1]">
                  I Help Local Service Businesses Generate <span className="text-[var(--google-blue)]">Consistent, High-Quality Leads</span> With Google Ads.
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground max-w-[600px] leading-relaxed">
                  Stop wasting ad spend on generic campaigns. Get a data-driven strategy designed specifically to acquire high-value customers for your service business.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/free-audit">
                  <Button size="lg" className="w-full sm:w-auto h-12 px-8 text-base font-medium shadow-md">
                    Book a Free Strategy Call
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <Link href="/free-audit">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto h-12 px-8 text-base font-medium">
                    Get a Free Google Ads Audit
                  </Button>
                </Link>
              </div>
              <div className="flex items-center gap-4 text-sm font-medium text-muted-foreground">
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
            
            <motion.div 
              className="relative mx-auto lg:ml-auto w-full max-w-md lg:max-w-none"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {/* Soft conic aura behind the portrait */}
              <div
                className="absolute -inset-6 portrait-aura rounded-[2rem] -z-10 pointer-events-none"
                aria-hidden="true"
              />
              <div className="relative aspect-[4/5] md:aspect-square lg:aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl bg-muted ring-1 ring-black/5">
                {/* Accent border effect */}
                <div className="absolute inset-0 border-4 border-white/20 z-10 rounded-2xl mix-blend-overlay pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 w-full h-1.5 flex z-20">
                  <div className="flex-1 bg-[var(--google-blue)]" />
                  <div className="flex-1 bg-[var(--google-red)]" />
                  <div className="flex-1 bg-[var(--google-yellow)]" />
                  <div className="flex-1 bg-[var(--google-green)]" />
                </div>
                <img 
                  src={portrait} 
                  alt="Pervej Mosharrof" 
                  className="w-full h-full object-cover object-center"
                />
              </div>
              
              {/* Floating stat card */}
              <motion.div 
                className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm p-4 rounded-xl shadow-xl border z-30 hidden sm:block"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[var(--google-blue)]/10 flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-[var(--google-blue)]" />
                  </div>
                  <div>
                    <div className="text-2xl font-display font-bold text-foreground">3.4x</div>
                    <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Average ROAS</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Campaigns Fail Section */}
      <section className="py-24 bg-gray-50/50 border-y">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">
              Why Most Google Ads Campaigns Fail
            </h2>
            <p className="text-lg text-muted-foreground">
              Many service businesses burn through thousands of dollars before realizing their campaigns are fundamentally flawed.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Broad Keyword Targeting",
                desc: "Bidding on generic terms that attract unqualified clicks instead of high-intent searchers ready to buy.",
                icon: Target
              },
              {
                title: "Poor Conversion Tracking",
                desc: "Flying blind without knowing exactly which keywords and ads are actually generating leads or sales.",
                icon: BarChart3
              },
              {
                title: "Unoptimized Landing Pages",
                desc: "Sending expensive traffic to a confusing homepage instead of a focused, high-converting landing page.",
                icon: Search
              },
              {
                title: "Ignoring Negative Keywords",
                desc: "Wasting budget on irrelevant searches because negative keyword lists aren't actively managed.",
                icon: CheckCircle2
              },
              {
                title: "Weak Ad Copy",
                desc: "Using generic messaging that fails to stand out from competitors or address the customer's specific pain points.",
                icon: Search
              },
              {
                title: "Set It and Forget It",
                desc: "Treating Google Ads as a passive channel rather than actively testing, optimizing, and scaling weekly.",
                icon: TrendingUp
              }
            ].map((problem, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Card className="h-full bg-white border card-lift">
                  <CardContent className="p-6">
                    <div className="w-10 h-10 rounded-lg bg-[var(--google-red)]/10 flex items-center justify-center mb-4">
                      <problem.icon className="w-5 h-5 text-[var(--google-red)]" />
                    </div>
                    <h3 className="font-display text-xl font-semibold mb-2">{problem.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{problem.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Framework Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">
              A Proven Framework for Growth
            </h2>
            <p className="text-lg text-muted-foreground">
              My 4-step methodology turns unpredictable ad spend into a reliable customer acquisition machine.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Audit & Strategy",
                desc: "Deep dive into your account, competitors, and market to identify wasted spend and new opportunities.",
                color: "var(--google-blue)"
              },
              {
                step: "02",
                title: "Precise Setup",
                desc: "Restructuring campaigns with hyper-relevant ad groups, exact match keywords, and compelling copy.",
                color: "var(--google-red)"
              },
              {
                step: "03",
                title: "Flawless Tracking",
                desc: "Implementing rigorous conversion tracking so every dollar is measured and attributed correctly.",
                color: "var(--google-yellow)"
              },
              {
                step: "04",
                title: "Optimize & Scale",
                desc: "Continuous A/B testing, bid adjustments, and scaling the winners to maximize your ROAS.",
                color: "var(--google-green)"
              }
            ].map((step, i) => (
              <motion.div 
                key={i}
                className="relative flex flex-col"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div 
                  className="w-16 h-16 rounded-2xl flex items-center justify-center font-display text-2xl font-bold text-white mb-6 shadow-lg"
                  style={{ backgroundColor: step.color }}
                >
                  {step.step}
                </div>
                <h3 className="font-display text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p>
                {i < 3 && (
                  <div className="hidden lg:block absolute top-8 left-20 right-0 h-[2px] bg-gray-100 -z-10"></div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-24 bg-cta-mesh text-white relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 relative">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Numbers That Speak for Themselves
            </h2>
            <p className="text-gray-400 text-lg">
              Delivering measurable impact for service businesses across multiple industries.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { stat: "$12M+", label: "Ad Spend Managed", color: "var(--google-blue)" },
              { stat: "3.4x", label: "Average ROAS", color: "var(--google-red)" },
              { stat: "200+", label: "Campaigns Launched", color: "var(--google-yellow)" },
              { stat: "45%", label: "Avg. CPL Reduction", color: "var(--google-green)" }
            ].map((item, i) => (
              <motion.div 
                key={i}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8 text-center hover:bg-white/[0.07] hover:border-white/20 transition-colors"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div 
                  className="w-3 h-3 rounded-full mx-auto mb-4"
                  style={{ backgroundColor: item.color }}
                ></div>
                <div className="font-display text-4xl md:text-5xl font-bold mb-2">{item.stat}</div>
                <div className="text-sm font-medium text-gray-400 uppercase tracking-wider">{item.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio / Real Account Results */}
      <section className="py-24 bg-white border-t">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold border-transparent bg-secondary text-secondary-foreground mb-4">
              <span className="w-2 h-2 rounded-full bg-[var(--google-green)] mr-2"></span>
              Live Account Snapshots
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">
              Real Results From Real Campaigns
            </h2>
            <p className="text-lg text-muted-foreground">
              Direct screenshots from Google Ads accounts I've personally managed — clicks, conversions, and spend that speak for themselves.
            </p>
          </div>

          {(() => {
            const items = [
              { src: result02, title: "Enterprise Search Account", metrics: ["233K Clicks", "35.2M Impressions", "$94.2K Managed"], accent: "var(--google-blue)" },
              { src: result01, title: "High-Volume Lead Campaign", metrics: ["52.3K Clicks", "6.1M Impressions", "£37.1K Managed"], accent: "var(--google-red)" },
              { src: result04, title: "Long-Term Performance Account", metrics: ["23.4K Clicks", "1.8K Conversions", "$3.96 Avg. CPC"], accent: "var(--google-yellow)" },
              { src: result03, title: "Conversion-Focused Optimization", metrics: ["29% Conv. Rate", "96 Conversions", "$27.21 Cost / Conv."], accent: "var(--google-green)" },
              { src: result05, title: "Lean Local Service Campaign", metrics: ["101 Clicks", "1 Conversion", "$36.45 Daily Budget"], accent: "var(--google-blue)" },
            ];
            return (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {items.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                    className={i === 0 ? "md:col-span-2 lg:col-span-2" : ""}
                  >
                    <Card className="h-full overflow-hidden bg-white border card-lift">
                      <div className="relative aspect-[16/9] bg-gray-50 overflow-hidden border-b">
                        <img
                          src={item.src}
                          alt={item.title}
                          className="w-full h-full object-cover object-top"
                          loading="lazy"
                        />
                        <div
                          className="absolute top-0 left-0 w-full h-1"
                          style={{ backgroundColor: item.accent }}
                        />
                      </div>
                      <CardContent className="p-5">
                        <h3 className="font-display text-base font-semibold text-foreground mb-3">
                          {item.title}
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {item.metrics.map((m, mi) => (
                            <span
                              key={mi}
                              className="inline-flex items-center text-xs font-medium px-2.5 py-1 rounded-full bg-secondary text-secondary-foreground"
                            >
                              {m}
                            </span>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            );
          })()}

          <p className="text-center text-xs text-muted-foreground mt-8 max-w-2xl mx-auto">
            Account names, client identifiers, and sensitive details are intentionally hidden to protect client confidentiality.
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div 
            className="bg-cta-mesh text-white rounded-3xl p-10 md:p-16 text-center max-w-4xl mx-auto relative overflow-hidden shadow-2xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="absolute top-0 left-0 w-full h-1.5 flex">
              <div className="flex-1 bg-[var(--google-blue)]" />
              <div className="flex-1 bg-[var(--google-red)]" />
              <div className="flex-1 bg-[var(--google-yellow)]" />
              <div className="flex-1 bg-[var(--google-green)]" />
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight mb-6">
              Ready to Scale Your Lead Generation?
            </h2>
            <p className="text-lg text-white/70 max-w-2xl mx-auto mb-10">
              Book a free strategy call today. We'll analyze your current approach, identify missed opportunities, and map out a custom plan for your business. No obligations.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link href="/free-audit">
                <Button size="lg" className="w-full sm:w-auto h-14 px-8 text-base font-medium shadow-lg">
                  Book a Free Strategy Call
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
