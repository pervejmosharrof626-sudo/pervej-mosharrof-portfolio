import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight, Calendar, MessageCircle } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function ThankYou() {
  return (
    <div className="flex flex-col w-full min-h-[calc(100vh-64px)] bg-[#0b1020]">
      <section className="flex-1 flex items-center justify-center py-24 px-4 bg-cta-mesh relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
          style={{
            backgroundImage:
              "linear-gradient(to right,rgba(255,255,255,0.03) 1px,transparent 1px),linear-gradient(to bottom,rgba(255,255,255,0.03) 1px,transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />

        <motion.div
          className="relative z-10 max-w-2xl w-full mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Check icon */}
          <motion.div
            className="w-24 h-24 rounded-full bg-[var(--google-green)]/20 flex items-center justify-center mx-auto mb-8"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.2 }}
          >
            <CheckCircle2 className="w-12 h-12 text-[var(--google-green)]" />
          </motion.div>

          {/* Google color bar */}
          <div className="flex justify-center gap-2 mb-8">
            {["var(--google-blue)", "var(--google-red)", "var(--google-yellow)", "var(--google-green)"].map((c, i) => (
              <motion.div
                key={i}
                className="h-1 w-12 rounded-full"
                style={{ backgroundColor: c }}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.4, delay: 0.35 + i * 0.08 }}
              />
            ))}
          </div>

          <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
            Thank You!
          </h1>
          <p className="text-lg md:text-xl text-white/60 leading-relaxed mb-10 max-w-lg mx-auto">
            Your message has been received. I'll review your details and get back to you within{" "}
            <strong className="text-white">24 hours</strong>.
          </p>

          {/* What's next */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-8 text-left mb-10">
            <h2 className="font-display text-lg font-bold mb-5 text-center text-white">What happens next?</h2>
            <div className="space-y-5">
              {[
                { step: "1", color: "var(--google-blue)",  title: "Review",         desc: "I'll carefully review your submission and prepare a tailored response." },
                { step: "2", color: "var(--google-red)",   title: "Follow-up",      desc: "You'll hear from me within 24 hours via email or WhatsApp." },
                { step: "3", color: "var(--google-green)", title: "Strategy Call",  desc: "We'll schedule a free call to discuss your goals and the best path forward." },
              ].map((item) => (
                <div key={item.step} className="flex items-start gap-4">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-white text-sm font-bold"
                    style={{ backgroundColor: item.color }}
                  >
                    {item.step}
                  </div>
                  <div>
                    <p className="font-semibold text-white">{item.title}</p>
                    <p className="text-sm text-white/50">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="https://wa.me/message/VQAMD2MMFLTHI1" target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="outline" className="w-full sm:w-auto h-12 px-6 gap-2 border-white/20 text-white/80 hover:bg-white/10 hover:text-white bg-transparent">
                <MessageCircle className="w-4 h-4" />
                Chat on WhatsApp
              </Button>
            </a>
            <a href="https://calendly.com/pervejmosharrof626/new-meeting" target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="w-full sm:w-auto h-12 px-6 gap-2 bg-[var(--google-blue)] hover:bg-[var(--google-blue)]/90 text-white">
                <Calendar className="w-4 h-4" />
                Book a Strategy Call
              </Button>
            </a>
          </div>

          <div className="mt-8">
            <Link href="/">
              <span className="text-sm text-white/40 hover:text-white transition-colors inline-flex items-center gap-1 cursor-pointer">
                Back to Home
                <ArrowRight className="w-3 h-3" />
              </span>
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
