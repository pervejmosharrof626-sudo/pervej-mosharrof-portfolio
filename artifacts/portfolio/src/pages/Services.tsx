import React from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { 
  Settings, 
  Search, 
  Target, 
  MousePointerClick, 
  TrendingUp, 
  CheckCircle2,
  ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { BrandBar } from "@/components/ui/BrandBar";

export default function Services() {
  const services = [
    {
      id: "setup",
      title: "Google Ads Account Setup",
      description: "A strong foundation is the difference between a profitable campaign and a money pit. I build hyper-segmented, conversion-focused accounts from scratch.",
      icon: Settings,
      color: "var(--google-blue)",
      includes: [
        "Comprehensive keyword research & selection",
        "Competitor analysis & gap identification",
        "Campaign structuring (Search, Display, Performance Max)",
        "Ad copywriting & asset creation",
        "Negative keyword list development"
      ],
      outcome: "An account structured to minimize wasted spend and capture high-intent searchers from day one."
    },
    {
      id: "audit",
      title: "Ads Account Audit",
      description: "Already running ads but not seeing the ROI you expect? I'll tear down your existing campaigns to uncover exactly where your budget is bleeding.",
      icon: Search,
      color: "var(--google-red)",
      includes: [
        "Wasted spend analysis & budget reallocation",
        "Keyword match-type & search term review",
        "Quality Score & ad relevance evaluation",
        "Conversion tracking verification",
        "Actionable, prioritized roadmap for improvement"
      ],
      outcome: "Clear visibility into why your current campaigns are failing and exact steps to fix them."
    },
    {
      id: "tracking",
      title: "Conversion Tracking Setup",
      description: "If you can't measure it, you can't manage it. I implement robust tracking so you know exactly which keywords turn into revenue.",
      icon: Target,
      color: "var(--google-yellow)",
      includes: [
        "Google Tag Manager (GTM) configuration",
        "Google Analytics 4 (GA4) integration",
        "Form submission & phone call tracking",
        "Offline conversion imports (CRM integration)",
        "Custom dashboard creation in Looker Studio"
      ],
      outcome: "100% confidence in your data, allowing for algorithmic bidding and precise ROI calculation."
    },
    {
      id: "landing-page",
      title: "Landing Page Optimization",
      description: "Great ads are useless if your landing page doesn't convert. I optimize the post-click experience to turn expensive traffic into qualified leads.",
      icon: MousePointerClick,
      color: "var(--google-green)",
      includes: [
        "UX/UI audit of existing destination pages",
        "Conversion rate optimization (CRO) recommendations",
        "Message match alignment (Ad to Landing Page)",
        "A/B testing strategy development",
        "Mobile experience optimization"
      ],
      outcome: "Higher conversion rates, lower cost-per-lead, and better Quality Scores from Google."
    },
    {
      id: "management",
      title: "Ongoing Campaign Management",
      description: "Google Ads is not 'set it and forget it'. I actively manage, test, and scale your campaigns weekly to continuously improve performance.",
      icon: TrendingUp,
      color: "var(--google-blue)",
      includes: [
        "Weekly bid optimization & budget pacing",
        "Continuous A/B testing of ad copy & assets",
        "Search term monitoring & negative keyword expansion",
        "Algorithmic bid strategy management (tCPA, tROAS)",
        "Detailed monthly performance reporting & strategy calls"
      ],
      outcome: "Consistent, scalable lead generation that grows your business month over month."
    }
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
              Specialized Google Ads Services
            </motion.h1>
            <motion.p 
              className="text-lg md:text-xl text-muted-foreground leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              End-to-end management, strategic audits, and technical setups designed exclusively to generate high-quality leads for service businesses.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-5xl mx-auto space-y-16">
            {services.map((service, index) => (
              <motion.div 
                key={service.id}
                id={service.id}
                className="scroll-mt-24"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
              >
                <Card className="overflow-hidden border shadow-sm hover:shadow-md transition-shadow">
                  <div className="h-1.5 w-full" style={{ backgroundColor: service.color }} />
                  <CardContent className="p-8 md:p-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                      <div className="lg:col-span-5 space-y-6">
                        <div 
                          className="w-14 h-14 rounded-xl flex items-center justify-center bg-opacity-10"
                          style={{ backgroundColor: `${service.color}15` }}
                        >
                          <service.icon 
                            className="w-7 h-7" 
                            style={{ color: service.color }} 
                          />
                        </div>
                        <div>
                          <h2 className="font-display text-2xl font-bold mb-3">{service.title}</h2>
                          <p className="text-muted-foreground leading-relaxed">
                            {service.description}
                          </p>
                        </div>
                        <div className="bg-gray-50 rounded-lg p-4 border">
                          <p className="text-sm font-medium text-foreground mb-1">The Outcome:</p>
                          <p className="text-sm text-muted-foreground">{service.outcome}</p>
                        </div>
                      </div>
                      
                      <div className="lg:col-span-7">
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-6">
                          What's Included
                        </h3>
                        <ul className="space-y-4">
                          {service.includes.map((item, i) => (
                            <li key={i} className="flex items-start gap-3">
                              <CheckCircle2 
                                className="w-5 h-5 mt-0.5 shrink-0" 
                                style={{ color: service.color }} 
                              />
                              <span className="text-foreground">{item}</span>
                            </li>
                          ))}
                        </ul>
                        
                        <div className="mt-10 pt-6 border-t">
                          <Link href={`/free-audit?service=${service.id}`}>
                            <Button variant="outline" className="group">
                              Discuss this service
                              <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gray-50 border-t">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="font-display text-3xl font-bold mb-6">Not sure which service you need?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10">
            Let's jump on a quick discovery call. I'll take a look at your current marketing efforts and recommend the highest-leverage next steps.
          </p>
          <Link href="/free-audit">
            <Button size="lg" className="h-14 px-8 text-base font-medium shadow-md">
              Book a Free Strategy Call
            </Button>
          </Link>
        </div>
      </section>
      <BrandBar />
    </div>
  );
}
