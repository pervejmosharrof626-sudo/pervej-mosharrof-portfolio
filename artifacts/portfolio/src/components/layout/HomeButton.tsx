import { motion } from "framer-motion";
import { Link } from "wouter";
import { Home } from "lucide-react";

export function HomeButton() {
  return (
    <motion.div
      className="fixed bottom-24 right-6 z-50"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 20, delay: 1.4 }}
    >
      <Link href="/">
        <motion.a
          aria-label="Go to Home"
          className="flex items-center justify-center w-12 h-12 rounded-full bg-white border border-gray-200 shadow-lg text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary"
          whileHover={{ scale: 1.1, boxShadow: "0 8px 24px rgba(66,133,244,0.18)" }}
          whileTap={{ scale: 0.95 }}
        >
          <Home className="w-5 h-5 text-[var(--google-blue)]" />
        </motion.a>
      </Link>
    </motion.div>
  );
}
