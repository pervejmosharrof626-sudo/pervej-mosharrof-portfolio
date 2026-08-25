import React, { useRef, useState } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { ArrowRight, CheckCircle2, TrendingUp, Target, Search, BarChart3, Phone, Mail, User, Briefcase, Building2, Calendar } from "lucide-react";
import portrait from "@/assets/pervej-portrait-opt.jpg";
import result01 from "@/assets/results/result-01.jpg";
import result02 from "@/assets/results/result-02.jpg";
import result03 from "@/assets/results/result-03.jpg";
import result04 from "@/assets/results/result-04.jpg";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { submitForm } from "@/lib/formSubmit";

const SERVICES = [
  "Google Ads Campaign Audit — $100",
  "Google Ads Campaign Setup — $150",
  "Google Ads Campaign Management — $300/mo",
  "Conversion Tracking Setup — $120",
  "Landing Page Audit — $50",
] as const;

const SERVICE_ICONS = [Search, Briefcase, TrendingUp, BarChart3, Target];

const BUDGETS = [
  "Under $500/mo",
  "$500 – $1,000/mo",
  "$1,000 – $3,000/mo",
  "$3,000 – $10,000/mo",
  "$10,000+/mo",
] as const;

/* ── Consultancy form schema ── */
const consultSchema = z.object({
  name:  z.string().min(2, "Name required"),
  email: z.string().email("Valid email required"),
  phone: z.string().optional().or(z.literal("")),
});
type ConsultValues = z.infer<typeof consultSchema>;

/* ── Order form schema ── */
const orderSchema = z.object({
  name:    z.string().min(2, "Name required"),
  service: z.string().min(1, "Please select a service"),
  business: z.string().min(2, "Business name required"),
  budget:  z.string().min(1, "Please select a budget"),
  email:   z.string().email("Valid email required"),
  phone:   z.string().optional().or(z.literal("")),
});
type OrderValues = z.infer<typeof orderSchema>;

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
  const [, setLocation] = useLocation();
  const initialTab = typeof window !== "undefined" && new URLSearchParams(window.location.search).get("form") === "order" ? "order" : "consult";
  const [activeTab, setActiveTab] = useState<"consult" | "order">(initialTab);
  const [consultDone, setConsultDone] = useState(false);
  const [consultSubmitting, setConsultSubmitting] = useState(false);
  const [consultError, setConsultError] = useState<string | null>(null);
  const [orderDone, setOrderDone] = useState(false);
  const [orderSubmitting, setOrderSubmitting] = useState(false);
  const [orderError, setOrderError] = useState<string | null>(null);
  const formCardRef = useRef<HTMLDivElement>(null);

  /* ── Consultancy form ── */
  const consultForm = useForm<ConsultValues>({
    resolver: zodResolver(consultSchema),
    defaultValues: { name: "", email: "", phone: "" },
  });

  const onConsultSubmit = async (data: ConsultValues) => {
    setConsultError(null);
    setConsultSubmitting(true);
    try {
      await submitForm({
        formName: "consultancy",
        name:  data.name,
        email: data.email,
        phone: data.phone || undefined,
      });
      setConsultDone(true);
      setTimeout(() => setLocation("/thank-you"), 1800);
    } catch (err) {
      setConsultError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setConsultSubmitting(false);
    }
  };

  /* ── Order form ── */
  const orderForm = useForm<OrderValues>({
    resolver: zodResolver(orderSchema),
    defaultValues: { name: "", service: "", business: "", budget: "", email: "", phone: "" },
  });

  const onOrderSubmit = async (data: OrderValues) => {
    setOrderError(null);
    setOrderSubmitting(true);
    try {
      await submitForm({
        formName: "service-order",
        name:     data.name,
        email:    data.email,
        phone:    data.phone || undefined,
        service:  data.service,
        business: data.business,
        budget:   data.budget,
      });
      setOrderDone(true);
      setTimeout(() => setLocation("/thank-you"), 1800);
    } catch (err) {
      setOrderError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setOrderSubmitting(false);
    }
  };

  const inputCls = (hasError?: boolean) =>
    `bg-white/10 border-white/20 text-white placeholder:text-white/30 focus-visible:ring-[var(--google-blue)] focus-visible:border-[var(--google-blue)] h-11 ${hasError ? "border-red-500" : ""}`;

  const handleOrderService = (service: string) => {
    orderForm.setValue("service", service, { shouldValidate: true });
    setActiveTab("order");
    requestAnimationFrame(() => {
      formCardRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  };

  return (
    <div className="flex flex-col w-full bg-[#0f172a]">

      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-cta-mesh pt-10 pb-16 md:pt-20 md:pb-24">
        <div className="absolute inset-0 bg-dark-grid pointer-events-none" aria-hidden="true" />
        <div className="container mx-auto px-4 md:px-6 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

            {/* Left — portrait + text */}
            <motion.div
              className="lg:col-span-7 flex flex-col space-y-6 text-center lg:text-left items-center lg:items-start order-1"
              initial="hidden" animate="show" variants={fadeUp}
            >
              {/* Portrait (mobile: centered, desktop: inline with text) */}
              <motion.div
                className="relative mx-auto lg:mx-0 w-[130px] h-[130px] shrink-0"
                initial="hidden" animate="show" variants={scaleIn}
              >
                <div className="absolute -inset-3 portrait-aura rounded-full -z-10 pointer-events-none" aria-hidden="true" />
                <div className="w-full h-full rounded-full overflow-hidden ring-2 ring-white/15 shadow-xl">
                  <img src={portrait} alt="Pervej Mosharrof" className="w-full h-full object-cover object-top" />
                </div>
                <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center" style={{ background: "var(--google-green)" }}>
                  <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                </div>
              </motion.div>

              <div className="space-y-4">
                <div className="inline-flex items-center rounded-full border border-white/20 px-3 py-1 text-xs font-semibold text-white/80 bg-white/10">
                  <span className="w-2 h-2 rounded-full bg-[var(--google-blue)] mr-2"></span>
                  Certified Google Ads Specialist
                </div>
                <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-[1.1]">
                  I Help Local Service Businesses Generate{" "}
                  <span className="text-[var(--google-blue)]">Consistent, High-Quality Leads</span>{" "}
                  With Google Ads.
                </h1>
                <p className="text-base md:text-lg text-white/60 max-w-[540px] leading-relaxed">
                  Stop wasting ad spend on generic campaigns. Get a data-driven strategy designed
                  specifically to acquire high-value customers for your service business.
                </p>
              </div>

              <div className="flex flex-wrap justify-center lg:justify-start gap-x-5 gap-y-2 text-sm text-white/55">
                {["Transparent reporting", "No long-term contracts", "24hr response time"].map((t) => (
                  <span key={t} className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[var(--google-green)]" /> {t}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Right — dual-tab form card */}
            <motion.div
              className="lg:col-span-5 order-2 w-full"
              initial="hidden" animate="show" variants={scaleIn}
              style={{ transitionDelay: "0.15s" }}
            >
              <div ref={formCardRef} className="bg-white/5 border border-white/15 rounded-2xl overflow-hidden shadow-2xl shadow-black/30">
                {/* colour bar */}
                <div className="h-1 w-full flex">
                  <div className="flex-1 bg-[var(--google-blue)]" />
                  <div className="flex-1 bg-[var(--google-red)]" />
                  <div className="flex-1 bg-[var(--google-yellow)]" />
                  <div className="flex-1 bg-[var(--google-green)]" />
                </div>

                {/* Tab switcher */}
                <div className="flex border-b border-white/10">
                  {([
                    { id: "consult", label: "Book Consultancy", icon: Calendar },
                    { id: "order",   label: "Order a Service",  icon: Briefcase },
                  ] as const).map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex-1 flex items-center justify-center gap-2 py-3.5 text-sm font-semibold transition-colors ${
                        activeTab === tab.id
                          ? "text-white border-b-2 border-[var(--google-blue)] bg-white/5"
                          : "text-white/40 hover:text-white/70"
                      }`}
                    >
                      <tab.icon className="w-4 h-4" />
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="p-6 md:p-8">
                  <AnimatePresence mode="wait">

                    {/* ── Consultancy tab ── */}
                    {activeTab === "consult" && (
                      <motion.div
                        key="consult"
                        initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 12 }}
                        transition={{ duration: 0.2 }}
                      >
                        {consultDone ? (
                          <div className="text-center py-6">
                            <div className="w-14 h-14 bg-[var(--google-green)]/20 rounded-full flex items-center justify-center mx-auto mb-4">
                              <CheckCircle2 className="w-7 h-7 text-[var(--google-green)]" />
                            </div>
                            <p className="font-display text-lg font-bold text-white mb-1">Request received!</p>
                            <p className="text-sm text-white/50">Redirecting you now…</p>
                          </div>
                        ) : (
                          <>
                            <div className="mb-5">
                              <h2 className="font-display text-lg font-bold text-white mb-0.5">Book a Consultancy Call</h2>
                              <p className="text-sm text-white/50">Not sure where to start? Tell me a bit — I'll reach out within 24 hours.</p>
                            </div>
                            <form onSubmit={consultForm.handleSubmit(onConsultSubmit)} className="space-y-4">
                              {/* Name */}
                              <div className="space-y-1.5">
                                <Label className="text-white/70 text-xs uppercase tracking-wide">Your Name <span className="text-red-400">*</span></Label>
                                <div className="relative">
                                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 pointer-events-none" />
                                  <Input placeholder="John Doe" {...consultForm.register("name")} className={`${inputCls(!!consultForm.formState.errors.name)} pl-9`} />
                                </div>
                                {consultForm.formState.errors.name && <p className="text-xs text-red-400">{consultForm.formState.errors.name.message}</p>}
                              </div>
                              {/* Email + Phone (optional) */}
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div className="space-y-1.5">
                                  <Label className="text-white/70 text-xs uppercase tracking-wide">Email <span className="text-red-400">*</span></Label>
                                  <div className="relative">
                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 pointer-events-none" />
                                    <Input type="email" placeholder="you@example.com" {...consultForm.register("email")} className={`${inputCls(!!consultForm.formState.errors.email)} pl-9`} />
                                  </div>
                                  {consultForm.formState.errors.email && <p className="text-xs text-red-400">{consultForm.formState.errors.email.message}</p>}
                                </div>
                                <div className="space-y-1.5">
                                  <Label className="text-white/70 text-xs uppercase tracking-wide">Phone <span className="text-white/30">(optional)</span></Label>
                                  <div className="relative">
                                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 pointer-events-none" />
                                    <Input type="tel" placeholder="+1 555 000 0000" {...consultForm.register("phone")} className={`${inputCls()} pl-9`} />
                                  </div>
                                </div>
                              </div>
                              {consultError && (
                                <p className="text-xs text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">{consultError}</p>
                              )}
                              <Button type="submit" size="lg" disabled={consultForm.formState.isSubmitting || consultSubmitting}
                                className="w-full h-12 text-base font-semibold bg-[var(--google-blue)] hover:bg-[var(--google-blue)]/90 text-white shadow-lg shadow-blue-500/20">
                                {consultForm.formState.isSubmitting || consultSubmitting ? "Sending…" : "Book My Consultancy Call"}
                                {!consultForm.formState.isSubmitting && !consultSubmitting && <ArrowRight className="ml-2 w-4 h-4" />}
                              </Button>
                              <p className="text-center text-xs text-white/30">No commitment · 24hr response guaranteed</p>
                            </form>
                          </>
                        )}
                      </motion.div>
                    )}

                    {/* ── Order a Service tab ── */}
                    {activeTab === "order" && (
                      <motion.div
                        key="order"
                        initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }}
                        transition={{ duration: 0.2 }}
                      >
                        {orderDone ? (
                          <div className="text-center py-6">
                            <div className="w-14 h-14 bg-[var(--google-green)]/20 rounded-full flex items-center justify-center mx-auto mb-4">
                              <CheckCircle2 className="w-7 h-7 text-[var(--google-green)]" />
                            </div>
                            <p className="font-display text-lg font-bold text-white mb-1">Order received!</p>
                            <p className="text-sm text-white/50">Redirecting you now…</p>
                          </div>
                        ) : (
                          <>
                            <div className="mb-5">
                              <h2 className="font-display text-lg font-bold text-white mb-0.5">Order a Service</h2>
                              <p className="text-sm text-white/50">Know what you need? Fill in the details and I'll confirm within 24 hours.</p>
                            </div>
                            <form onSubmit={orderForm.handleSubmit(onOrderSubmit)} className="space-y-3.5">
                              {/* Name */}
                              <div className="space-y-1.5">
                                <Label className="text-white/70 text-xs uppercase tracking-wide">Your Name <span className="text-red-400">*</span></Label>
                                <div className="relative">
                                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 pointer-events-none" />
                                  <Input placeholder="John Doe" {...orderForm.register("name")} className={`${inputCls(!!orderForm.formState.errors.name)} pl-9`} />
                                </div>
                                {orderForm.formState.errors.name && <p className="text-xs text-red-400">{orderForm.formState.errors.name.message}</p>}
                              </div>
                              {/* Service */}
                              <div className="space-y-1.5">
                                <Label className="text-white/70 text-xs uppercase tracking-wide">Service <span className="text-red-400">*</span></Label>
                                <div className="relative">
                                  <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 pointer-events-none z-10" />
                                  <Select value={orderForm.watch("service") || undefined} onValueChange={(val) => orderForm.setValue("service", val, { shouldValidate: true })}>
                                    <SelectTrigger className={`bg-white/10 border-white/20 text-white focus:ring-[var(--google-blue)] h-11 pl-9 ${orderForm.formState.errors.service ? "border-red-500" : ""}`}>
                                      <SelectValue placeholder="Select a service…" />
                                    </SelectTrigger>
                                    <SelectContent className="bg-[#111827] border-white/20 text-white">
                                      {SERVICES.map((s) => (
                                        <SelectItem key={s} value={s} className="focus:bg-white/10 focus:text-white">{s}</SelectItem>
                                      ))}
                                    </SelectContent>
                                  </Select>
                                </div>
                                {orderForm.formState.errors.service && <p className="text-xs text-red-400">{orderForm.formState.errors.service.message}</p>}
                              </div>
                              {/* Business + Budget */}
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div className="space-y-1.5">
                                  <Label className="text-white/70 text-xs uppercase tracking-wide">Business Name <span className="text-red-400">*</span></Label>
                                  <div className="relative">
                                    <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 pointer-events-none" />
                                    <Input placeholder="Acme Inc." {...orderForm.register("business")} className={`${inputCls(!!orderForm.formState.errors.business)} pl-9`} />
                                  </div>
                                  {orderForm.formState.errors.business && <p className="text-xs text-red-400">{orderForm.formState.errors.business.message}</p>}
                                </div>
                                <div className="space-y-1.5">
                                  <Label className="text-white/70 text-xs uppercase tracking-wide">Monthly Ad Budget <span className="text-red-400">*</span></Label>
                                  <Select onValueChange={(val) => orderForm.setValue("budget", val, { shouldValidate: true })}>
                                    <SelectTrigger className={`bg-white/10 border-white/20 text-white focus:ring-[var(--google-blue)] h-11 ${orderForm.formState.errors.budget ? "border-red-500" : ""}`}>
                                      <SelectValue placeholder="Budget range…" />
                                    </SelectTrigger>
                                    <SelectContent className="bg-[#111827] border-white/20 text-white">
                                      {BUDGETS.map((b) => (
                                        <SelectItem key={b} value={b} className="focus:bg-white/10 focus:text-white">{b}</SelectItem>
                                      ))}
                                    </SelectContent>
                                  </Select>
                                  {orderForm.formState.errors.budget && <p className="text-xs text-red-400">{orderForm.formState.errors.budget.message}</p>}
                                </div>
                              </div>
                              {/* Email + Phone */}
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div className="space-y-1.5">
                                  <Label className="text-white/70 text-xs uppercase tracking-wide">Email <span className="text-red-400">*</span></Label>
                                  <div className="relative">
                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 pointer-events-none" />
                                    <Input type="email" placeholder="you@example.com" {...orderForm.register("email")} className={`${inputCls(!!orderForm.formState.errors.email)} pl-9`} />
                                  </div>
                                  {orderForm.formState.errors.email && <p className="text-xs text-red-400">{orderForm.formState.errors.email.message}</p>}
                                </div>
                                <div className="space-y-1.5">
                                  <Label className="text-white/70 text-xs uppercase tracking-wide">Phone <span className="text-white/30">(optional)</span></Label>
                                  <div className="relative">
                                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 pointer-events-none" />
                                    <Input type="tel" placeholder="+1 555 000 0000" {...orderForm.register("phone")} className={`${inputCls()} pl-9`} />
                                  </div>
                                </div>
                              </div>
                              {orderError && (
                                <p className="text-xs text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">{orderError}</p>
                              )}
                              <Button type="submit" size="lg" disabled={orderForm.formState.isSubmitting || orderSubmitting}
                                className="w-full h-12 text-base font-semibold bg-[var(--google-green)] hover:bg-[var(--google-green)]/90 text-white shadow-lg shadow-green-500/20">
                                {orderForm.formState.isSubmitting || orderSubmitting ? "Sending…" : "Place My Order"}
                                {!orderForm.formState.isSubmitting && !orderSubmitting && <ArrowRight className="ml-2 w-4 h-4" />}
                              </Button>
                              <p className="text-center text-xs text-white/30">Confirmed within 24 hours · Secure</p>
                            </form>
                          </>
                        )}
                      </motion.div>
                    )}

                  </AnimatePresence>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ── Services ── */}
      <section className="py-12 md:py-16 bg-[#0f172a] border-t border-white/10">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            className="text-center max-w-2xl mx-auto mb-8 md:mb-10"
            initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}
          >
            <h2 className="font-display text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-white mb-2">
              Services &amp; Pricing
            </h2>
            <p className="text-sm md:text-base text-white/60">
              Pick the service you need — click a card to jump straight to the order form.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 md:gap-4">
            {SERVICES.map((s, i) => {
              const [name, price] = s.split(" — ");
              const Icon = SERVICE_ICONS[i] ?? Briefcase;
              return (
                <button
                  key={s}
                  type="button"
                  onClick={() => handleOrderService(s)}
                  className="group text-left h-full bg-white/5 border border-white/10 rounded-xl p-4 hover:bg-white/[0.08] hover:border-[var(--google-blue)]/40 transition-colors card-lift"
                >
                  <div className="w-9 h-9 rounded-lg bg-[var(--google-blue)]/15 flex items-center justify-center mb-3">
                    <Icon className="w-4 h-4 text-[var(--google-blue)]" />
                  </div>
                  <h3 className="font-display text-sm font-semibold text-white mb-1 leading-snug">{name}</h3>
                  <p className="text-base font-bold text-[var(--google-green)] mb-2">{price}</p>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-white/50 group-hover:text-white transition-colors">
                    Order Now <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Why Campaigns Fail ── */}
      <section className="py-16 md:py-24 bg-[#111827] border-y border-white/10">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            className="text-center max-w-3xl mx-auto mb-10 md:mb-16"
            initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}
          >
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white mb-3 md:mb-4">
              Why Most Google Ads Campaigns Fail
            </h2>
            <p className="text-base md:text-lg text-white/65">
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
                <p className="text-white/65 text-sm leading-relaxed">{problem.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Framework ── */}
      <section className="py-16 md:py-24 bg-[#0f172a]">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            className="text-center max-w-3xl mx-auto mb-12 md:mb-20"
            initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}
          >
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white mb-3 md:mb-4">
              A Proven Framework for Growth
            </h2>
            <p className="text-base md:text-lg text-white/65">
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
                <p className="text-white/65 text-sm leading-relaxed">{step.desc}</p>
                {i < 3 && <div className="hidden lg:block absolute top-8 left-20 right-0 h-[2px] bg-white/10 -z-10" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Numbers ── */}
      <section className="py-16 md:py-24 bg-[#111827] border-y border-white/10">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            className="text-center max-w-3xl mx-auto mb-10 md:mb-16"
            initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}
          >
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white mb-3 md:mb-4">
              Numbers That Speak for Themselves
            </h2>
            <p className="text-white/65 text-base md:text-lg">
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
                <div className="text-sm font-medium text-white/65 uppercase tracking-wider">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Portfolio / Real Results ── */}
      <section className="py-16 md:py-24 bg-[#0f172a]">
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
            <p className="text-base md:text-lg text-white/65">
              Direct screenshots from Google Ads accounts I've personally managed — clicks, conversions, and spend that speak for themselves.
            </p>
          </motion.div>

          {(() => {
            const items = [
              { src: result02, title: "Enterprise Search Account",       metrics: ["233K Clicks", "35.2M Impressions", "$94.2K Managed"],    accent: "var(--google-blue)" },
              { src: result01, title: "High-Volume Lead Generation",     metrics: ["52.3K Clicks", "6.1M Impressions", "£37.1K Managed"],    accent: "var(--google-red)" },
              { src: result04, title: "Long-Term ROAS Growth",           metrics: ["23.4K Clicks", "1.8K Conversions", "$3.96 Avg. CPC"],    accent: "var(--google-yellow)" },
              { src: result03, title: "Conversion-Focused Optimization", metrics: ["29% Conv. Rate", "96 Conversions", "$27.21 Cost/Conv."], accent: "var(--google-green)" },
            ];
            return (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {items.map((item, i) => (
                  <div key={i} className={`h-full overflow-hidden bg-white/5 border border-white/10 rounded-xl hover:bg-white/[0.08] hover:border-white/20 transition-colors card-lift ${i === 0 ? "md:col-span-2 lg:col-span-2" : ""}`}>
                    <div className="relative aspect-[16/9] bg-white/5 overflow-hidden border-b border-white/10">
                      <img src={item.src} alt={item.title} className="w-full h-full object-cover object-top" loading="lazy" decoding="async" />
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

          <div className="flex flex-col items-center gap-4 mt-10">
            <Link href="/case-studies">
              <Button
                size="lg"
                variant="outline"
                className="h-13 px-10 text-base font-semibold border-white/25 text-white hover:bg-white/10 hover:border-white/40 hover:text-white bg-transparent transition-all duration-200 group"
              >
                Show All Real Client Projects
                <ArrowRight className="ml-2 w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" />
              </Button>
            </Link>
            <p className="text-center text-xs text-white/30 max-w-2xl mx-auto">
              Account names, client identifiers, and sensitive details are intentionally hidden to protect client confidentiality.
            </p>
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="py-16 md:py-24 bg-[#111827] border-t border-white/10">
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
            <Link href="/contact">
              <Button size="lg" className="w-full sm:w-auto h-12 md:h-14 px-8 text-sm md:text-base font-semibold bg-[var(--google-blue)] hover:bg-[var(--google-blue)]/90 text-white shadow-lg shadow-blue-500/20">
                Book Free Consultancy
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
