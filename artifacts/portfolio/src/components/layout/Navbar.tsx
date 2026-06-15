import React from "react";
import { Link } from "wouter";
import { Menu, X, MessageCircle } from "lucide-react";

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);

  const navLinks = [
    { name: "Services", href: "/services" },
    { name: "Pricing", href: "/pricing" },
    { name: "About", href: "/about" },
    { name: "Case Studies", href: "/case-studies" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#0f172a]" style={{ transform: "translateZ(0)" }}>
      {/* Top announcement bar */}
      <a
        href="https://wa.me/message/VQAMD2MMFLTHI1"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 w-full bg-[var(--google-green)] hover:bg-[#2d9649] transition-colors py-1.5 px-4 text-white text-xs font-medium"
      >
        <MessageCircle className="w-3.5 h-3.5 shrink-0" />
        <span>WhatsApp: <strong>+880 1884-654401</strong> — Click to chat now</span>
      </a>
      <div className="container mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="flex flex-col">
            <span className="font-display font-semibold text-lg leading-none tracking-tight text-white">Pervej Mosharrof</span>
            <span className="text-xs text-white/50 font-medium uppercase tracking-wider">Google Ads Specialist</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <div className="flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-white/70 hover:text-white transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>
          <Link
            href="/free-audit"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-semibold ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 bg-[var(--google-blue)] text-white hover:bg-[var(--google-blue)]/90 h-10 px-5 py-2 shadow-sm"
          >
            Book a Free Strategy Call
          </Link>
        </nav>

        {/* Mobile Nav Toggle */}
        <button
          className="md:hidden p-2 -mr-2 text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav Drawer */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-[#0f172a] border-b border-white/10 shadow-lg p-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-base font-medium p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-md transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-4 border-t border-white/10">
            <Link
              href="/free-audit"
              className="w-full inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-semibold bg-[var(--google-blue)] text-white hover:bg-[var(--google-blue)]/90 h-10 px-4 py-2 shadow-sm"
              onClick={() => setIsOpen(false)}
            >
              Book a Free Strategy Call
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
