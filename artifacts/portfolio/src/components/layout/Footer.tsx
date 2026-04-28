import React from "react";
import { Link } from "wouter";
import { BrandBar } from "@/components/ui/BrandBar";

export function Footer() {
  return (
    <footer className="bg-white border-t">
      <BrandBar className="h-1.5 w-full" />
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          <div className="md:col-span-2 space-y-4">
            <div>
              <h3 className="font-display font-semibold text-lg">Pervej Mosharrof</h3>
              <p className="text-sm text-muted-foreground mt-1">Google Ads Specialist</p>
            </div>
            <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
              Helping local service businesses generate consistent, high-quality leads with data-driven Google Ads campaigns.
            </p>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-medium text-sm uppercase tracking-wider text-foreground">Links</h4>
            <ul className="space-y-2.5">
              <li><Link href="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">Home</Link></li>
              <li><Link href="/services" className="text-sm text-muted-foreground hover:text-primary transition-colors">Services</Link></li>
              <li><Link href="/case-studies" className="text-sm text-muted-foreground hover:text-primary transition-colors">Case Studies</Link></li>
              <li><Link href="/about" className="text-sm text-muted-foreground hover:text-primary transition-colors">About</Link></li>
            </ul>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-medium text-sm uppercase tracking-wider text-foreground">Contact</h4>
            <ul className="space-y-2.5">
              <li><Link href="/contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">Contact Form</Link></li>
              <li><Link href="/free-audit" className="text-sm text-primary font-medium hover:underline">Free Audit</Link></li>
              <li><a href="https://www.linkedin.com/in/pervejmosharrof" target="_blank" rel="noreferrer" className="text-sm text-muted-foreground hover:text-primary transition-colors">LinkedIn</a></li>
              <li><a href="https://wa.me/message/VQAMD2MMFLTHI1" target="_blank" rel="noreferrer" className="text-sm text-muted-foreground hover:text-primary transition-colors">WhatsApp</a></li>
              <li><a href="https://calendly.com/pervejmosharrof626/new-meeting" target="_blank" rel="noreferrer" className="text-sm text-muted-foreground hover:text-primary transition-colors">Calendly</a></li>
              <li><a href="mailto:pervejmosharrof626@gmail.com" className="text-sm text-muted-foreground hover:text-primary transition-colors">Email</a></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Pervej Mosharrof. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span>Built for results.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}