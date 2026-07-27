import React, { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useLocation } from "wouter";
import { Mail, MessageCircle, Calendar, Linkedin, CheckCircle2, ArrowRight, Phone, User, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useSubmitAudit } from "@workspace/api-client-react";

const SERVICES = [
  "Google Ads Campaign Audit — $100",
  "Google Ads Campaign Setup — $150",
  "Google Ads Campaign Management — $300/mo",
  "Conversion Tracking Setup — $120",
  "Landing Page Audit — $50",
] as const;

const formSchema = z.object({
  name: z.string().min(2, "Name required"),
  email: z.string().email("Valid email required"),
  phone: z.string().min(7, "Phone required").optional().or(z.literal("")),
  service: z.string().min(1, "Please select a service"),
});

type FormValues = z.infer<typeof formSchema>;

const inputCls = (hasError?: boolean) =>
  `bg-white/10 border-white/20 text-white placeholder:text-white/30 focus-visible:ring-[var(--google-blue)] focus-visible:border-[var(--google-blue)] h-11 ${hasError ? "border-red-500" : ""}`;

const contactMethods = [
  { icon: MessageCircle, title: "WhatsApp",  desc: "Fastest way to reach me",   link: "https://wa.me/message/VQAMD2MMFLTHI1",                color: "var(--google-green)",  label: "Message on WhatsApp" },
  { icon: Calendar,      title: "Calendly",  desc: "Schedule a meeting",         link: "https://calendly.com/pervejmosharrof626/new-meeting", color: "var(--google-red)",    label: "Pick a time slot" },
  { icon: Mail,          title: "Email",     desc: "For detailed inquiries",     link: "mailto:pervejmosharrof626@gmail.com",                 color: "var(--google-blue)",   label: "pervejmosharrof626@gmail.com" },
  { icon: Linkedin,      title: "LinkedIn",  desc: "Connect professionally",     link: "https://www.linkedin.com/in/pervejmosharrof",        color: "var(--google-yellow)", label: "View Profile" },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [, setLocation] = useLocation();
  const submitAudit = useSubmitAudit();

  const { register, handleSubmit, setValue, formState: { errors, isSubmitting } } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", email: "", phone: "", service: "" },
  });

  const onSubmit = async (data: FormValues) => {
    setSubmitError(null);
    try {
      await submitAudit.mutateAsync({
        data: {
          name: data.name,
          email: data.email,
          phone: data.phone || "Not provided",
          service: data.service,
          businessName: "Not specified",
          spend: "Not specified",
          challenge: `Consultancy booking via contact page. Service: ${data.service}`,
        },
      });
      window.dataLayer = window.dataLayer ?? [];
      window.dataLayer.push({ event: "contact_form_submitted", form_type: "consultancy", user_email: data.email });
      setSubmitted(true);
      setTimeout(() => setLocation("/thank-you"), 1800);
    } catch (err) {
      setSubmitError(
        (err as { data?: { error?: string } } | undefined)?.data?.error ??
        (err instanceof Error ? err.message : "Something went wrong. Please try again.")
      );
    }
  };

  return (
    <div className="flex flex-col w-full bg-[#0f172a]">

      {/* Hero */}
      <section className="bg-cta-mesh py-20 border-b border-white/10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center space-y-5">
            <motion.h1
              className="font-display text-4xl md:text-5xl font-bold tracking-tight text-white"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            >
              Get in Touch
            </motion.h1>
            <motion.p
              className="text-lg text-white/60 leading-relaxed"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}
            >
              Ready to start? Select a service and I'll reach out within 24 hours to confirm the details.
            </motion.p>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-[#0f172a]">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 max-w-6xl mx-auto">

            {/* Left: contact methods */}
            <motion.div
              className="lg:col-span-5 space-y-8"
              initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.6 }}
            >
              <div>
                <h2 className="font-display text-2xl font-bold mb-6 text-white">Other Ways to Reach Me</h2>
                <div className="space-y-3">
                  {contactMethods.map((m) => (
                    <a
                      key={m.title}
                      href={m.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-4 group p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/[0.08] hover:border-white/20 transition-colors"
                    >
                      <div className="w-11 h-11 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: `${m.color}20` }}>
                        <m.icon className="w-5 h-5" style={{ color: m.color }} />
                      </div>
                      <div>
                        <p className="font-semibold text-white text-sm">{m.title}</p>
                        <p className="text-xs text-white/45 mb-0.5">{m.desc}</p>
                        <span className="text-xs font-medium flex items-center gap-1 group-hover:underline" style={{ color: m.color }}>
                          {m.label}
                          <ArrowRight className="w-3 h-3 opacity-0 -ml-1.5 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                        </span>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-xl p-6 space-y-3">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[var(--google-green)]" />
                  <span className="text-sm text-white/75">Response within 24 hours</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[var(--google-green)]" />
                  <span className="text-sm text-white/75">No commitment required</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[var(--google-green)]" />
                  <span className="text-sm text-white/75">Focused on your specific goals</span>
                </div>
              </div>
            </motion.div>

            {/* Right: booking form */}
            <motion.div
              className="lg:col-span-7"
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="bg-white/5 border border-white/15 rounded-2xl overflow-hidden shadow-2xl shadow-black/30">
                <div className="h-1 w-full flex">
                  <div className="flex-1 bg-[var(--google-blue)]" />
                  <div className="flex-1 bg-[var(--google-red)]" />
                  <div className="flex-1 bg-[var(--google-yellow)]" />
                  <div className="flex-1 bg-[var(--google-green)]" />
                </div>
                <div className="p-7 md:p-9">
                  {submitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-10"
                    >
                      <div className="w-16 h-16 bg-[var(--google-green)]/20 rounded-full flex items-center justify-center mx-auto mb-5">
                        <CheckCircle2 className="w-8 h-8 text-[var(--google-green)]" />
                      </div>
                      <p className="font-display text-xl font-bold text-white mb-1">Request received!</p>
                      <p className="text-sm text-white/50">Redirecting you now…</p>
                    </motion.div>
                  ) : (
                    <>
                      <div className="mb-6">
                        <h2 className="font-display text-xl font-bold text-white mb-1">Book a Consultancy Call</h2>
                        <p className="text-sm text-white/50">Fill in your details — I'll confirm within 24 hours.</p>
                      </div>

                      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                        {/* Name */}
                        <div className="space-y-1.5">
                          <Label className="text-white/70 text-xs uppercase tracking-wide">Your Name <span className="text-red-400">*</span></Label>
                          <div className="relative">
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 pointer-events-none" />
                            <Input placeholder="John Doe" {...register("name")} className={`${inputCls(!!errors.name)} pl-9`} />
                          </div>
                          {errors.name && <p className="text-xs text-red-400">{errors.name.message}</p>}
                        </div>

                        {/* Service */}
                        <div className="space-y-1.5">
                          <Label className="text-white/70 text-xs uppercase tracking-wide">Service Needed <span className="text-red-400">*</span></Label>
                          <div className="relative">
                            <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 pointer-events-none z-10" />
                            <Select onValueChange={(val) => setValue("service", val, { shouldValidate: true })}>
                              <SelectTrigger className={`bg-white/10 border-white/20 text-white focus:ring-[var(--google-blue)] h-11 pl-9 ${errors.service ? "border-red-500" : ""}`}>
                                <SelectValue placeholder="Select a service…" />
                              </SelectTrigger>
                              <SelectContent className="bg-[#111827] border-white/20 text-white">
                                {SERVICES.map((s) => (
                                  <SelectItem key={s} value={s} className="focus:bg-white/10 focus:text-white">{s}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                          {errors.service && <p className="text-xs text-red-400">{errors.service.message}</p>}
                        </div>

                        {/* Email + Phone */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div className="space-y-1.5">
                            <Label className="text-white/70 text-xs uppercase tracking-wide">Email <span className="text-red-400">*</span></Label>
                            <div className="relative">
                              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 pointer-events-none" />
                              <Input type="email" placeholder="you@example.com" {...register("email")} className={`${inputCls(!!errors.email)} pl-9`} />
                            </div>
                            {errors.email && <p className="text-xs text-red-400">{errors.email.message}</p>}
                          </div>
                          <div className="space-y-1.5">
                            <Label className="text-white/70 text-xs uppercase tracking-wide">Phone <span className="text-white/30">(optional)</span></Label>
                            <div className="relative">
                              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 pointer-events-none" />
                              <Input type="tel" placeholder="+1 555 000 0000" {...register("phone")} className={`${inputCls(!!errors.phone)} pl-9`} />
                            </div>
                          </div>
                        </div>

                        {submitError && (
                          <p className="text-xs text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">{submitError}</p>
                        )}

                        <Button
                          type="submit"
                          size="lg"
                          disabled={isSubmitting || submitAudit.isPending}
                          className="w-full h-12 text-base font-semibold bg-[var(--google-blue)] hover:bg-[var(--google-blue)]/90 text-white shadow-lg shadow-blue-500/20 mt-1"
                        >
                          {isSubmitting || submitAudit.isPending ? "Sending…" : "Book My Consultancy Call"}
                        </Button>
                        <p className="text-center text-xs text-white/30">No commitment · 24hr response guaranteed</p>
                      </form>
                    </>
                  )}
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>
    </div>
  );
}
