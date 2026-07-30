import React, { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { CheckCircle2, Phone, Mail, User, Briefcase } from "lucide-react";
import { useLocation } from "wouter";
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

const formSchema = z.object({
  name:    z.string().min(2, "Name required"),
  email:   z.string().email("Valid email required"),
  phone:   z.string().optional().or(z.literal("")),
  service: z.string().min(1, "Please select a service"),
});
type FormValues = z.infer<typeof formSchema>;

const inputCls = (hasError?: boolean) =>
  `bg-white/10 border-white/20 text-white placeholder:text-white/30 focus-visible:ring-[var(--google-blue)] focus-visible:border-[var(--google-blue)] h-11 ${hasError ? "border-red-500" : ""}`;

export default function FreeAudit() {
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [, setLocation] = useLocation();

  const { register, handleSubmit, setValue, formState: { errors, isSubmitting } } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", email: "", phone: "", service: "" },
  });

  const onSubmit = async (data: FormValues) => {
    setSubmitError(null);
    setSubmitting(true);
    try {
      await submitForm({
        formName: "audit-request",
        name:    data.name,
        email:   data.email,
        phone:   data.phone || undefined,
        service: data.service,
      });
      setSubmitted(true);
      setTimeout(() => setLocation("/thank-you"), 1800);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col w-full bg-[#0f172a] min-h-[calc(100vh-64px)]">

      {/* Hero */}
      <section className="bg-cta-mesh py-16 border-b border-white/10">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-2xl mx-auto space-y-4">
          <motion.div
            className="inline-flex items-center rounded-full border border-white/20 px-3 py-1 text-xs font-semibold text-white/80 bg-white/10"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}
          >
            <span className="w-2 h-2 rounded-full bg-[var(--google-blue)] mr-2" />
            Google Ads Specialist
          </motion.div>
          <motion.h1
            className="font-display text-4xl md:text-5xl font-bold tracking-tight text-white"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.08 }}
          >
            Book a Consultancy Call
          </motion.h1>
          <motion.p
            className="text-lg text-white/55 leading-relaxed"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.16 }}
          >
            Tell me which service you need — I'll review your situation and get back within 24 hours.
          </motion.p>
        </div>
      </section>

      {/* Form */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-lg mx-auto">
            <motion.div
              className="bg-white/5 border border-white/15 rounded-2xl overflow-hidden shadow-2xl shadow-black/30"
              initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}
            >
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
                    className="text-center py-8"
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
                      <h2 className="font-display text-xl font-bold text-white mb-1">Your Details</h2>
                      <p className="text-sm text-white/50">I'll reach out within 24 hours to confirm.</p>
                    </div>

                    {/* Hidden field for Netlify Forms AJAX */}
                    <input type="hidden" name="form-name" value="audit-request" />

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                      {/* Name */}
                      <div className="space-y-1.5">
                        <Label className="text-white/70 text-xs uppercase tracking-wide">
                          Your Name <span className="text-red-400">*</span>
                        </Label>
                        <div className="relative">
                          <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 pointer-events-none" />
                          <Input placeholder="John Doe" {...register("name")} className={`${inputCls(!!errors.name)} pl-9`} />
                        </div>
                        {errors.name && <p className="text-xs text-red-400">{errors.name.message}</p>}
                      </div>

                      {/* Service */}
                      <div className="space-y-1.5">
                        <Label className="text-white/70 text-xs uppercase tracking-wide">
                          Service Needed <span className="text-red-400">*</span>
                        </Label>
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
                          <Label className="text-white/70 text-xs uppercase tracking-wide">
                            Email <span className="text-red-400">*</span>
                          </Label>
                          <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 pointer-events-none" />
                            <Input type="email" placeholder="you@example.com" {...register("email")} className={`${inputCls(!!errors.email)} pl-9`} />
                          </div>
                          {errors.email && <p className="text-xs text-red-400">{errors.email.message}</p>}
                        </div>
                        <div className="space-y-1.5">
                          <Label className="text-white/70 text-xs uppercase tracking-wide">
                            Phone <span className="text-white/30">(optional)</span>
                          </Label>
                          <div className="relative">
                            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 pointer-events-none" />
                            <Input type="tel" placeholder="+1 555 000 0000" {...register("phone")} className={`${inputCls()} pl-9`} />
                          </div>
                        </div>
                      </div>

                      {submitError && (
                        <p className="text-xs text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">
                          {submitError}
                        </p>
                      )}

                      <Button
                        type="submit"
                        size="lg"
                        disabled={isSubmitting || submitting}
                        className="w-full h-12 text-base font-semibold bg-[var(--google-blue)] hover:bg-[var(--google-blue)]/90 text-white shadow-lg shadow-blue-500/20 mt-1"
                      >
                        {isSubmitting || submitting ? "Sending…" : "Book My Consultancy Call"}
                      </Button>
                      <p className="text-center text-xs text-white/30">No commitment · 24hr response guaranteed</p>
                    </form>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
