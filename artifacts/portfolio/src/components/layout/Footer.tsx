import React from "react";
import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-[#080d1a] border-t border-white/10">
      <div className="w-full h-1 flex">
        <div className="flex-1 bg-[var(--google-blue)]" />
        <div className="flex-1 bg-[var(--google-red)]" />
        <div className="flex-1 bg-[var(--google-yellow)]" />
        <div className="flex-1 bg-[var(--google-green)]" />
      </div>
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          <div className="md:col-span-2 space-y-4">
            <div>
              <h3 className="font-display font-semibold text-lg text-white">Pervej Mosharrof</h3>
              <p className="text-sm text-white/40 mt-1">Google Ads Specialist</p>
            </div>
            <p className="text-sm text-white/40 max-w-sm leading-relaxed">
              Helping local service businesses generate consistent, high-quality leads with data-driven Google Ads campaigns.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-medium text-sm uppercase tracking-wider text-white/60">Links</h4>
            <ul className="space-y-2.5">
              <li><Link href="/" className="text-sm text-white/40 hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/services" className="text-sm text-white/40 hover:text-white transition-colors">Services</Link></li>
              <li><Link href="/pricing" className="text-sm text-white/40 hover:text-white transition-colors">Pricing</Link></li>
              <li><Link href="/case-studies" className="text-sm text-white/40 hover:text-white transition-colors">Case Studies</Link></li>
              <li><Link href="/about" className="text-sm text-white/40 hover:text-white transition-colors">About</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-medium text-sm uppercase tracking-wider text-white/60">Contact</h4>
            <ul className="space-y-2.5">
              <li><Link href="/contact" className="text-sm text-white/40 hover:text-white transition-colors">Contact Form</Link></li>
              <li><Link href="/free-audit" className="text-sm text-[var(--google-blue)] font-medium hover:underline">Free Audit</Link></li>
              <li><a href="https://www.linkedin.com/in/pervejmosharrof" target="_blank" rel="noreferrer" className="text-sm text-white/40 hover:text-white transition-colors">LinkedIn</a></li>
              <li><a href="https://wa.me/message/VQAMD2MMFLTHI1" target="_blank" rel="noreferrer" className="text-sm text-white/40 hover:text-white transition-colors">WhatsApp</a></li>
              <li><a href="https://calendly.com/pervejmosharrof626/new-meeting" target="_blank" rel="noreferrer" className="text-sm text-white/40 hover:text-white transition-colors">Calendly</a></li>
              <li><a href="mailto:pervejmosharrof626@gmail.com" className="text-sm text-white/40 hover:text-white transition-colors">Email</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/30">
            © {new Date().getFullYear()} Pervej Mosharrof. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-sm text-white/30">
            <span>Built for results.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
