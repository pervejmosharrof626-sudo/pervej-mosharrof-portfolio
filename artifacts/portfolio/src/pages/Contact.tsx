import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useLocation, useSearch } from "wouter";
import { Mail, MessageCircle, Calendar, Linkedin, CheckCircle2, ArrowRight, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useSubmitContact } from "@workspace/api-client-react";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  message: z.string().min(10, "Please enter a message (at least 10 characters)"),
});

type FormValues = z.infer<typeof formSchema>;

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const submitContact = useSubmitContact();
  const [, setLocation] = useLocation();
  const search = useSearch();

  const selectedService = React.useMemo(() => {
    const params = new URLSearchParams(search);
    return params.get("service") ?? null;
  }, [search]);

  const { register, handleSubmit, setValue, formState: { errors, isSubmitting } } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", email: "", message: "" },
  });

  useEffect(() => {
    if (selectedService) {
      setValue("message", `I'd like to order: ${selectedService}\n\nPlease let me know the next steps.`);
    }
  }, [selectedService, setValue]);

  const onSubmit = async (data: FormValues) => {
    setSubmitError(null);
    try {
      await submitContact.mutateAsync({ data });
      window.dataLayer = window.dataLayer ?? [];
      window.dataLayer.push({ event: "contact_form_submitted", form_type: "contact", user_email: data.email });
      setLocation("/thank-you");
    } catch (err) {
      const message =
        (err as { data?: { error?: string } } | undefined)?.data?.error ??
        (err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setSubmitError(message);
    }
  };

  const contactMethods = [
    { icon: MessageCircle, title: "WhatsApp",  description: "Fastest way to reach me",     link: "https://wa.me/message/VQAMD2MMFLTHI1",                   label: "Message on WhatsApp",            color: "var(--google-green)" },
    { icon: Calendar,      title: "Calendly",  description: "Book a free strategy call",   link: "https://calendly.com/pervejmosharrof626/new-meeting",     label: "Schedule a meeting",             color: "var(--google-red)" },
    { icon: Mail,          title: "Email",     description: "For detailed inquiries",      link: "mailto:pervejmosharrof626@gmail.com",                      label: "pervejmosharrof626@gmail.com",   color: "var(--google-blue)" },
    { icon: Linkedin,      title: "LinkedIn",  description: "Connect professionally",      link: "https://www.linkedin.com/in/pervejmosharrof",              label: "View Profile",                   color: "var(--google-yellow)" },
  ];

  return (
    <div className="flex flex-col w-full bg-[#0f172a]">

      {/* Hero */}
      <section className="bg-cta-mesh py-20 border-b border-white/10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <motion.h1
              className="font-display text-4xl md:text-5xl font-bold tracking-tight text-white"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            >
              Get in Touch
            </motion.h1>
            <motion.p
              className="text-lg md:text-xl text-white/60 leading-relaxed"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}
            >
              Whether you need a full account audit, ongoing management, or just have a quick question about Google Ads — I'm here to help.
            </motion.p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#0f172a]">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 max-w-6xl mx-auto">

            {/* Left: Contact methods */}
            <motion.div
              className="lg:col-span-5 space-y-10"
              initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.6 }}
            >
              <div>
                <h2 className="font-display text-2xl font-bold mb-6 text-white">Direct Contact</h2>
                <div className="space-y-4">
                  {contactMethods.map((method, i) => (
                    <a
                      key={i}
                      href={method.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-4 group p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/[0.08] hover:border-white/20 transition-colors"
                    >
                      <div className="w-12 h-12 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: `${method.color}20` }}>
                        <method.icon className="w-5 h-5" style={{ color: method.color }} />
                      </div>
                      <div>
                        <h3 className="font-semibold text-white">{method.title}</h3>
                        <p className="text-sm text-white/55 mb-1">{method.description}</p>
                        <span className="text-sm font-medium flex items-center gap-1 group-hover:underline" style={{ color: method.color }}>
                          {method.label}
                          <ArrowRight className="w-3 h-3 opacity-0 -ml-2 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                        </span>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              <div className="bg-white/5 p-8 rounded-2xl border border-white/10">
                <h3 className="font-display text-xl font-bold mb-3 text-white">Ready for a Deep Dive?</h3>
                <p className="text-sm text-white/65 mb-6 leading-relaxed">
                  If you're currently running ads and want to know why they aren't performing, the best next step is a comprehensive account audit.
                </p>
                <a
                  href="/free-audit"
                  className="inline-flex items-center justify-center w-full h-11 px-8 rounded-md text-sm font-semibold bg-[var(--google-blue)] text-white hover:bg-[var(--google-blue)]/90 transition-colors"
                >
                  Request Free Audit
                </a>
              </div>
            </motion.div>

            {/* Right: Form */}
            <motion.div
              className="lg:col-span-7"
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
                <div className="h-1 w-full flex">
                  <div className="flex-1 bg-[var(--google-blue)]" />
                  <div className="flex-1 bg-[var(--google-red)]" />
                  <div className="flex-1 bg-[var(--google-yellow)]" />
                  <div className="flex-1 bg-[var(--google-green)]" />
                </div>
                <div className="p-8 md:p-10">
                  {isSubmitted ? (
                    <motion.div className="text-center py-10" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
                      <div className="w-16 h-16 bg-[var(--google-green)]/20 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle2 className="w-8 h-8 text-[var(--google-green)]" />
                      </div>
                      <h3 className="font-display text-2xl font-bold mb-3 text-white">Message Sent!</h3>
                      <p className="text-white/65 mb-8">Thanks for reaching out. I'll get back to you within 24 hours.</p>
                      <Button onClick={() => setIsSubmitted(false)} variant="outline" className="border-white/20 text-white/80 hover:bg-white/10 bg-transparent">
                        Send Another Message
                      </Button>
                    </motion.div>
                  ) : (
                    <>
                      <div className="mb-8">
                        {selectedService && (
                          <div className="flex items-center gap-3 mb-5 px-4 py-3 rounded-xl bg-[var(--google-blue)]/10 border border-[var(--google-blue)]/30">
                            <ShoppingCart className="w-4 h-4 text-[var(--google-blue)] shrink-0" />
                            <div>
                              <p className="text-xs text-[var(--google-blue)]/70 font-medium uppercase tracking-wider">Selected Service</p>
                              <p className="text-sm font-bold text-white">{selectedService}</p>
                            </div>
                          </div>
                        )}
                        <h2 className="font-display text-2xl font-bold mb-2 text-white">
                          {selectedService ? "Complete Your Order" : "Send a Message"}
                        </h2>
                        <p className="text-white/65">
                          {selectedService
                            ? "Fill in your details below and I'll confirm your order within 24 hours."
                            : "Fill out the form below and I'll get back to you as soon as possible."}
                        </p>
                      </div>

                      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                        <div className="space-y-2">
                          <Label htmlFor="name" className="text-white/70">Your Name</Label>
                          <Input id="name" placeholder="John Doe" {...register("name")}
                            className={`bg-white/10 border-white/20 text-white placeholder:text-white/30 focus-visible:ring-[var(--google-blue)] focus-visible:border-[var(--google-blue)] ${errors.name ? "border-red-500" : ""}`}
                          />
                          {errors.name && <p className="text-xs text-red-400">{errors.name.message}</p>}
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="email" className="text-white/70">Email Address</Label>
                          <Input id="email" type="email" placeholder="john@example.com" {...register("email")}
                            className={`bg-white/10 border-white/20 text-white placeholder:text-white/30 focus-visible:ring-[var(--google-blue)] focus-visible:border-[var(--google-blue)] ${errors.email ? "border-red-500" : ""}`}
                          />
                          {errors.email && <p className="text-xs text-red-400">{errors.email.message}</p>}
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="message" className="text-white/70">Message</Label>
                          <Textarea id="message" placeholder="How can I help you?" {...register("message")}
                            className={`min-h-[150px] resize-y bg-white/10 border-white/20 text-white placeholder:text-white/30 focus-visible:ring-[var(--google-blue)] focus-visible:border-[var(--google-blue)] ${errors.message ? "border-red-500" : ""}`}
                          />
                          {errors.message && <p className="text-xs text-red-400">{errors.message.message}</p>}
                        </div>

                        {submitError && (
                          <div className="rounded-md border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                            {submitError}
                          </div>
                        )}

                        <Button type="submit" size="lg" className="w-full h-14 text-base font-semibold bg-[var(--google-blue)] hover:bg-[var(--google-blue)]/90 text-white shadow-lg shadow-blue-500/20"
                          disabled={isSubmitting || submitContact.isPending}>
                          {isSubmitting || submitContact.isPending ? "Sending..." : "Send Message"}
                        </Button>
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
