import React, { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { useLocation } from "wouter";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useSubmitAudit } from "@workspace/api-client-react";

const SERVICES = [
  "Free Google Ads Audit",
  "Google Ads Campaign Setup",
  "Ongoing Campaign Management",
  "Keyword Research & Strategy",
  "Conversion Tracking Setup",
  "Landing Page Optimization",
  "Performance Max Campaigns",
  "Other / Not Sure Yet",
] as const;

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  businessName: z.string().min(2, "Business name is required"),
  website: z.string().url("Please enter a valid URL (e.g., https://example.com)").optional().or(z.literal("")),
  service: z.string().min(1, "Please select a service"),
  spend: z.string().min(1, "Please select your monthly ad spend"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  email: z.string().email("Please enter a valid email address"),
  challenge: z.string().min(10, "Please briefly describe your main challenge"),
});

type FormValues = z.infer<typeof formSchema>;

export default function FreeAudit() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [_, setLocation] = useLocation();
  const submitAudit = useSubmitAudit();

  const { register, handleSubmit, setValue, formState: { errors, isSubmitting } } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", businessName: "", website: "", service: "", spend: "", phone: "", email: "", challenge: "" },
  });

  const onSubmit = async (data: FormValues) => {
    setSubmitError(null);
    try {
      const payload = {
        name: data.name,
        businessName: data.businessName,
        service: data.service,
        spend: data.spend,
        phone: data.phone,
        email: data.email,
        challenge: data.challenge,
        ...(data.website ? { website: data.website } : {}),
      };
      await submitAudit.mutateAsync({ data: payload });
      window.dataLayer = window.dataLayer ?? [];
      window.dataLayer.push({ event: "audit_form_submitted", form_type: "free_audit", monthly_spend: data.spend, user_email: data.email });
      setLocation("/thank-you");
    } catch (err) {
      const message =
        (err as { data?: { error?: string } } | undefined)?.data?.error ??
        (err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setSubmitError(message);
    }
  };

  const inputCls = (hasError?: boolean) =>
    `bg-white/10 border-white/20 text-white placeholder:text-white/30 focus-visible:ring-[var(--google-blue)] focus-visible:border-[var(--google-blue)] ${hasError ? "border-red-500" : ""}`;

  return (
    <div className="flex flex-col w-full bg-[#0f172a] min-h-[calc(100vh-64px)]">
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-20">
        <div className="max-w-5xl mx-auto">
          {isSubmitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
              className="bg-white/5 border border-white/10 p-10 md:p-16 rounded-2xl text-center"
            >
              <div className="w-20 h-20 bg-[var(--google-green)]/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10 text-[var(--google-green)]" />
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-4 text-white">Request Received Successfully</h2>
              <p className="text-lg text-white/50 max-w-2xl mx-auto mb-10">
                Thanks for reaching out! Your audit request is in the queue. I'll review your details and get back to you within 24 hours to schedule our strategy call.
              </p>
              <Button onClick={() => setLocation("/")} size="lg" className="bg-[var(--google-blue)] hover:bg-[var(--google-blue)]/90 text-white">
                Return to Homepage
              </Button>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">

              {/* Left trust column */}
              <div className="lg:col-span-5 space-y-8">
                <div>
                  <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-white mb-4 leading-tight">
                    Get Your Free <span className="text-[var(--google-blue)]">Account Audit</span>
                  </h1>
                  <p className="text-lg text-white/60 leading-relaxed">
                    Stop guessing why your campaigns aren't converting. Let an expert review your setup and find the hidden leaks in your ad spend.
                  </p>
                </div>

                <div className="bg-white/5 border border-white/10 p-8 rounded-xl space-y-6">
                  <h3 className="font-semibold text-lg text-white border-b border-white/10 pb-4">What happens next?</h3>
                  {[
                    { step: "1", color: "var(--google-blue)",   title: "Discovery",        desc: "Fill out the form with your details so I can understand your business context." },
                    { step: "2", color: "var(--google-red)",    title: "Deep Dive",        desc: "I'll request view-only access to your Google Ads account to analyze your current setup." },
                    { step: "3", color: "var(--google-yellow)", title: "Strategy Session", desc: "We'll jump on a 30-minute call to discuss my findings and the exact roadmap to fix them." },
                  ].map((s) => (
                    <div key={s.step} className="flex gap-4">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: `${s.color}20` }}>
                        <span className="font-bold text-sm" style={{ color: s.color }}>{s.step}</span>
                      </div>
                      <div>
                        <h4 className="font-medium text-white mb-1">{s.title}</h4>
                        <p className="text-sm text-white/40">{s.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-4 text-sm text-white/50 bg-[var(--google-blue)]/10 p-4 rounded-lg border border-[var(--google-blue)]/20">
                  <AlertCircle className="w-5 h-5 text-[var(--google-blue)] shrink-0" />
                  <p>This is a completely free, no-obligation audit. Turnaround time is typically 24-48 hours.</p>
                </div>
              </div>

              {/* Right form column */}
              <div className="lg:col-span-7">
                <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
                  <div className="h-1 w-full flex">
                    <div className="flex-1 bg-[var(--google-blue)]" />
                    <div className="flex-1 bg-[var(--google-red)]" />
                    <div className="flex-1 bg-[var(--google-yellow)]" />
                    <div className="flex-1 bg-[var(--google-green)]" />
                  </div>
                  <div className="p-8 md:p-10">
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="name" className="text-white/70">Your Name <span className="text-red-400">*</span></Label>
                          <Input id="name" placeholder="John Doe" {...register("name")} className={inputCls(!!errors.name)} />
                          {errors.name && <p className="text-xs text-red-400">{errors.name.message}</p>}
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="businessName" className="text-white/70">Business Name <span className="text-red-400">*</span></Label>
                          <Input id="businessName" placeholder="Acme Plumbing" {...register("businessName")} className={inputCls(!!errors.businessName)} />
                          {errors.businessName && <p className="text-xs text-red-400">{errors.businessName.message}</p>}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="website" className="text-white/70">Website URL</Label>
                        <Input id="website" placeholder="https://example.com" {...register("website")} className={inputCls(!!errors.website)} />
                        {errors.website && <p className="text-xs text-red-400">{errors.website.message}</p>}
                      </div>

                      <div className="space-y-2">
                        <Label className="text-white/70">Service You're Interested In <span className="text-red-400">*</span></Label>
                        <Select onValueChange={(val) => setValue("service", val, { shouldValidate: true })}>
                          <SelectTrigger className={`bg-white/10 border-white/20 text-white focus:ring-[var(--google-blue)] ${errors.service ? "border-red-500" : ""}`}>
                            <SelectValue placeholder="Select a service" />
                          </SelectTrigger>
                          <SelectContent className="bg-[#111827] border-white/20 text-white">
                            {SERVICES.map((s) => (
                              <SelectItem key={s} value={s} className="focus:bg-white/10 focus:text-white">{s}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        {errors.service && <p className="text-xs text-red-400">{errors.service.message}</p>}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="email" className="text-white/70">Email Address <span className="text-red-400">*</span></Label>
                          <Input id="email" type="email" placeholder="john@example.com" {...register("email")} className={inputCls(!!errors.email)} />
                          {errors.email && <p className="text-xs text-red-400">{errors.email.message}</p>}
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="phone" className="text-white/70">Phone Number <span className="text-red-400">*</span></Label>
                          <Input id="phone" type="tel" placeholder="(555) 123-4567" {...register("phone")} className={inputCls(!!errors.phone)} />
                          {errors.phone && <p className="text-xs text-red-400">{errors.phone.message}</p>}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="spend" className="text-white/70">Monthly Ad Spend <span className="text-red-400">*</span></Label>
                        <Select onValueChange={(val) => setValue("spend", val)}>
                          <SelectTrigger className={`bg-white/10 border-white/20 text-white focus:ring-[var(--google-blue)] ${errors.spend ? "border-red-500" : ""}`}>
                            <SelectValue placeholder="Select current ad spend" className="text-white/30" />
                          </SelectTrigger>
                          <SelectContent className="bg-[#111827] border-white/20 text-white">
                            <SelectItem value="Not currently running ads" className="focus:bg-white/10 focus:text-white">Not currently running ads</SelectItem>
                            <SelectItem value="Under $1,000" className="focus:bg-white/10 focus:text-white">$1,000 - $3,000</SelectItem>
                            <SelectItem value="$1,000 - $5,000" className="focus:bg-white/10 focus:text-white">$3,000 - $10,000</SelectItem>
                            <SelectItem value="$5,000 - $10,000" className="focus:bg-white/10 focus:text-white">$10,000 - $25,000</SelectItem>
                            <SelectItem value="$10,000+" className="focus:bg-white/10 focus:text-white">$25,000+</SelectItem>
                          </SelectContent>
                        </Select>
                        {errors.spend && <p className="text-xs text-red-400">{errors.spend.message}</p>}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="challenge" className="text-white/70">What is your biggest marketing challenge right now? <span className="text-red-400">*</span></Label>
                        <Textarea id="challenge" placeholder="e.g. We get clicks but no calls, our cost per lead is too high..."
                          className={`min-h-[120px] resize-y ${inputCls(!!errors.challenge)}`}
                          {...register("challenge")}
                        />
                        {errors.challenge && <p className="text-xs text-red-400">{errors.challenge.message}</p>}
                      </div>

                      {submitError && (
                        <div className="rounded-md border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                          {submitError}
                        </div>
                      )}

                      <Button type="submit" size="lg" className="w-full h-14 text-base font-semibold bg-[var(--google-blue)] hover:bg-[var(--google-blue)]/90 text-white shadow-lg shadow-blue-500/20"
                        disabled={isSubmitting || submitAudit.isPending}>
                        {isSubmitting || submitAudit.isPending ? "Submitting..." : "Request Free Audit"}
                      </Button>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
