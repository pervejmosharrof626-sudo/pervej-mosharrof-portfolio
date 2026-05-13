import React, { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useLocation } from "wouter";
import { Mail, MessageCircle, Calendar, Linkedin, CheckCircle2, ArrowRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { BrandBar } from "@/components/ui/BrandBar";
import { useSubmitContact } from "@workspace/api-client-react";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  message: z.string().min(10, "Please enter a message (at least 10 characters)")
});

type FormValues = z.infer<typeof formSchema>;

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const submitContact = useSubmitContact();
  const [, setLocation] = useLocation();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: ""
    }
  });

  const onSubmit = async (data: FormValues) => {
    setSubmitError(null);
    try {
      await submitContact.mutateAsync({ data });
      window.dataLayer = window.dataLayer ?? [];
      window.dataLayer.push({
        event: "contact_form_submitted",
        form_type: "contact",
        user_email: data.email,
      });
      setLocation("/thank-you");
    } catch (err) {
      const message =
        (err as { data?: { error?: string } } | undefined)?.data?.error ??
        (err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setSubmitError(message);
    }
  };

  const contactMethods = [
    {
      icon: MessageCircle,
      title: "WhatsApp",
      description: "Fastest way to reach me",
      link: "https://wa.me/message/VQAMD2MMFLTHI1",
      label: "Message on WhatsApp",
      color: "var(--google-green)"
    },
    {
      icon: Calendar,
      title: "Calendly",
      description: "Book a free strategy call",
      link: "https://calendly.com/pervejmosharrof626/new-meeting",
      label: "Schedule a meeting",
      color: "var(--google-red)"
    },
    {
      icon: Mail,
      title: "Email",
      description: "For detailed inquiries",
      link: "mailto:pervejmosharrof626@gmail.com",
      label: "pervejmosharrof626@gmail.com",
      color: "var(--google-blue)"
    },
    {
      icon: Linkedin,
      title: "LinkedIn",
      description: "Connect professionally",
      link: "https://www.linkedin.com/in/pervejmosharrof",
      label: "View Profile",
      color: "var(--google-yellow)"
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
              Get in Touch
            </motion.h1>
            <motion.p 
              className="text-lg md:text-xl text-muted-foreground leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Whether you need a full account audit, ongoing management, or just have a quick question about Google Ads—I'm here to help.
            </motion.p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 max-w-6xl mx-auto">
            {/* Contact Methods Column */}
            <motion.div 
              className="lg:col-span-5 space-y-10"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div>
                <h2 className="font-display text-2xl font-bold mb-6">Direct Contact</h2>
                <div className="space-y-6">
                  {contactMethods.map((method, i) => (
                    <a 
                      key={i} 
                      href={method.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-4 group p-4 -ml-4 rounded-xl hover:bg-gray-50 transition-colors"
                    >
                      <div 
                        className="w-12 h-12 rounded-full flex items-center justify-center shrink-0 bg-opacity-10 transition-colors group-hover:bg-opacity-20"
                        style={{ backgroundColor: `${method.color}15` }}
                      >
                        <method.icon className="w-5 h-5" style={{ color: method.color }} />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">{method.title}</h3>
                        <p className="text-sm text-muted-foreground mb-1">{method.description}</p>
                        <span 
                          className="text-sm font-medium flex items-center gap-1 group-hover:underline"
                          style={{ color: method.color }}
                        >
                          {method.label}
                          <ArrowRight className="w-3 h-3 opacity-0 -ml-2 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                        </span>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              <div className="bg-gray-50 p-8 rounded-2xl border">
                <h3 className="font-display text-xl font-bold mb-3">Ready for a Deep Dive?</h3>
                <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                  If you're currently running ads and want to know why they aren't performing, the best next step is a comprehensive account audit.
                </p>
                <a href="/free-audit" className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-8 shadow-sm w-full">
                  Request Free Audit
                </a>
              </div>
            </motion.div>

            {/* Contact Form Column */}
            <motion.div 
              className="lg:col-span-7"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card className="shadow-lg border-0 overflow-hidden">
                <BrandBar className="h-1.5" />
                <CardContent className="p-8 md:p-10">
                  {isSubmitted ? (
                    <motion.div 
                      className="text-center py-10"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                    >
                      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle2 className="w-8 h-8 text-[var(--google-green)]" />
                      </div>
                      <h3 className="font-display text-2xl font-bold mb-3">Message Sent!</h3>
                      <p className="text-muted-foreground mb-8">
                        Thanks for reaching out. I'll get back to you within 24 hours.
                      </p>
                      <Button onClick={() => setIsSubmitted(false)} variant="outline">
                        Send Another Message
                      </Button>
                    </motion.div>
                  ) : (
                    <>
                      <div className="mb-8">
                        <h2 className="font-display text-2xl font-bold mb-2">Send a Message</h2>
                        <p className="text-muted-foreground">Fill out the form below and I'll get back to you as soon as possible.</p>
                      </div>
                      
                      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                        <div className="space-y-2">
                          <Label htmlFor="name">Your Name</Label>
                          <Input 
                            id="name" 
                            placeholder="John Doe" 
                            {...register("name")}
                            className={errors.name ? "border-red-500 focus-visible:ring-red-500" : ""}
                          />
                          {errors.name && <p className="text-xs text-red-500">{errors.name.message}</p>}
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="email">Email Address</Label>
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
                          <Label htmlFor="message">Message</Label>
                          <Textarea 
                            id="message" 
                            placeholder="How can I help you?" 
                            className={`min-h-[150px] resize-y ${errors.message ? "border-red-500 focus-visible:ring-red-500" : ""}`}
                            {...register("message")}
                          />
                          {errors.message && <p className="text-xs text-red-500">{errors.message.message}</p>}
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
                          disabled={isSubmitting || submitContact.isPending}
                        >
                          {isSubmitting || submitContact.isPending ? "Sending..." : "Send Message"}
                        </Button>
                      </form>
                    </>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
