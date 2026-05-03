import React, { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { CheckCircle2, AlertCircle, TrendingUp, Target, Search } from "lucide-react";
import { useLocation } from "wouter";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { BrandBar } from "@/components/ui/BrandBar";
import { useSubmitAudit } from "@workspace/api-client-react";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  businessName: z.string().min(2, "Business name is required"),
  website: z.string().url("Please enter a valid URL (e.g., https://example.com)").optional().or(z.literal("")),
  spend: z.string().min(1, "Please select your monthly ad spend"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  email: z.string().email("Please enter a valid email address"),
  challenge: z.string().min(10, "Please briefly describe your main challenge")
});

type FormValues = z.infer<typeof formSchema>;

export default function FreeAudit() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [_, setLocation] = useLocation();
  const submitAudit = useSubmitAudit();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting }
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      businessName: "",
      website: "",
      spend: "",
      phone: "",
      email: "",
      challenge: ""
    }
  });

  const onSubmit = async (data: FormValues) => {
    setSubmitError(null);
    try {
      const payload = {
        name: data.name,
        businessName: data.businessName,
        spend: data.spend,
        phone: data.phone,
        email: data.email,
        challenge: data.challenge,
        ...(data.website ? { website: data.website } : {}),
      };
      await submitAudit.mutateAsync({ data: payload });
      setIsSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      window.dataLayer = window.dataLayer ?? [];
      window.dataLayer.push({
        event: "audit_form_submitted",
        form_type: "free_audit",
        monthly_spend: data.spend,
        user_email: data.email,
      });
    } catch (err) {
      const message =
        (err as { data?: { error?: string } } | undefined)?.data?.error ??
        (err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setSubmitError(message);
    }
  };

  return (
    <div className="flex flex-col w-full bg-gray-50 min-h-[calc(100vh-64px)]">
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-20">
        <div className="max-w-5xl mx-auto">
          {isSubmitted ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white p-10 md:p-16 rounded-2xl shadow-lg border text-center"
            >
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10 text-[var(--google-green)]" />
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Request Received Successfully</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10">
                Thanks for reaching out! Your audit request is in the queue. I'll review your details and get back to you within 24 hours to schedule our strategy call.
              </p>
              <Button onClick={() => setLocation("/")} size="lg">
                Return to Homepage
              </Button>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
              {/* Context / Trust column */}
              <div className="lg:col-span-5 space-y-8">
                <div>
                  <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-4 leading-tight">
                    Get Your Free <span className="text-[var(--google-blue)]">Account Audit</span>
                  </h1>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    Stop guessing why your campaigns aren't converting. Let an expert review your setup and find the hidden leaks in your ad spend.
                  </p>
                </div>
                
                <div className="space-y-6 bg-white p-8 rounded-xl border shadow-sm">
                  <h3 className="font-semibold text-lg border-b pb-4">What happens next?</h3>
                  
                  <div className="space-y-6">
                    <div className="flex gap-4">
                      <div className="w-8 h-8 rounded-full bg-[var(--google-blue)]/10 flex items-center justify-center shrink-0">
                        <span className="text-[var(--google-blue)] font-bold text-sm">1</span>
                      </div>
                      <div>
                        <h4 className="font-medium text-foreground mb-1">Discovery</h4>
                        <p className="text-sm text-muted-foreground">Fill out the form with your details so I can understand your business context.</p>
                      </div>
                    </div>
                    
                    <div className="flex gap-4">
                      <div className="w-8 h-8 rounded-full bg-[var(--google-red)]/10 flex items-center justify-center shrink-0">
                        <span className="text-[var(--google-red)] font-bold text-sm">2</span>
                      </div>
                      <div>
                        <h4 className="font-medium text-foreground mb-1">Deep Dive</h4>
                        <p className="text-sm text-muted-foreground">I'll request view-only access to your Google Ads account to analyze your current setup.</p>
                      </div>
                    </div>
                    
                    <div className="flex gap-4">
                      <div className="w-8 h-8 rounded-full bg-[var(--google-yellow)]/10 flex items-center justify-center shrink-0">
                        <span className="text-[var(--google-yellow)] font-bold text-sm">3</span>
                      </div>
                      <div>
                        <h4 className="font-medium text-foreground mb-1">Strategy Session</h4>
                        <p className="text-sm text-muted-foreground">We'll jump on a 30-minute call to discuss my findings and the exact roadmap to fix them.</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 text-sm text-muted-foreground bg-blue-50 p-4 rounded-lg border border-blue-100">
                  <AlertCircle className="w-5 h-5 text-[var(--google-blue)] shrink-0" />
                  <p>This is a completely free, no-obligation audit. Turnaround time is typically 24-48 hours.</p>
                </div>
              </div>
              
              {/* Form column */}
              <div className="lg:col-span-7">
                <Card className="shadow-lg border-0 overflow-hidden">
                  <BrandBar className="h-1.5" />
                  <CardContent className="p-8 md:p-10">
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="name">Your Name <span className="text-red-500">*</span></Label>
                          <Input 
                            id="name" 
                            placeholder="John Doe" 
                            {...register("name")}
                            className={errors.name ? "border-red-500 focus-visible:ring-red-500" : ""}
                          />
                          {errors.name && <p className="text-xs text-red-500">{errors.name.message}</p>}
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="businessName">Business Name <span className="text-red-500">*</span></Label>
                          <Input 
                            id="businessName" 
                            placeholder="Acme Plumbing" 
                            {...register("businessName")}
                            className={errors.businessName ? "border-red-500 focus-visible:ring-red-500" : ""}
                          />
                          {errors.businessName && <p className="text-xs text-red-500">{errors.businessName.message}</p>}
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="website">Website URL</Label>
                        <Input 
                          id="website" 
                          placeholder="https://example.com" 
                          {...register("website")}
                          className={errors.website ? "border-red-500 focus-visible:ring-red-500" : ""}
                        />
                        {errors.website && <p className="text-xs text-red-500">{errors.website.message}</p>}
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="email">Email Address <span className="text-red-500">*</span></Label>
                          <Input 
                            id="email" 
                            type="email" 
                            placeholder="john@example.com" 
                            {...register("email")}
                            className={errors.email ? "border-red-500 focus-visible:ring-red-500" : ""}
                          />
                          {errors.email && <p className="text-xs text-red-500">{errors.email.message}</p>}
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="phone">Phone Number <span className="text-red-500">*</span></Label>
                          <Input 
                            id="phone" 
                            type="tel" 
                            placeholder="(555) 123-4567" 
                            {...register("phone")}
                            className={errors.phone ? "border-red-500 focus-visible:ring-red-500" : ""}
                          />
                          {errors.phone && <p className="text-xs text-red-500">{errors.phone.message}</p>}
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="spend">Monthly Ad Spend <span className="text-red-500">*</span></Label>
                        <Select onValueChange={(val) => setValue("spend", val)}>
                          <SelectTrigger className={errors.spend ? "border-red-500 focus-visible:ring-red-500" : ""}>
                            <SelectValue placeholder="Select current ad spend" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Not currently running ads">Not currently running ads</SelectItem>
                            <SelectItem value="Under $1,000">$1,000 - $3,000</SelectItem>
                            <SelectItem value="$1,000 - $5,000">$3,000 - $10,000</SelectItem>
                            <SelectItem value="$5,000 - $10,000">$10,000 - $25,000</SelectItem>
                            <SelectItem value="$10,000+">$25,000+</SelectItem>
                          </SelectContent>
                        </Select>
                        {errors.spend && <p className="text-xs text-red-500">{errors.spend.message}</p>}
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="challenge">What is your biggest marketing challenge right now? <span className="text-red-500">*</span></Label>
                        <Textarea 
                          id="challenge" 
                          placeholder="e.g. We get clicks but no calls, our cost per lead is too high..." 
                          className={`min-h-[120px] resize-y ${errors.challenge ? "border-red-500 focus-visible:ring-red-500" : ""}`}
                          {...register("challenge")}
                        />
                        {errors.challenge && <p className="text-xs text-red-500">{errors.challenge.message}</p>}
                      </div>
                      
                      {submitError && (
                        <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                          {submitError}
                        </div>
                      )}

                      <Button 
                        type="submit" 
                        size="lg" 
                        className="w-full h-14 text-base font-medium"
                        disabled={isSubmitting || submitAudit.isPending}
                      >
                        {isSubmitting || submitAudit.isPending ? "Submitting..." : "Request Free Audit"}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
