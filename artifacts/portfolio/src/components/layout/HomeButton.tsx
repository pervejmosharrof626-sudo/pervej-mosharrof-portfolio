import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { Home } from "lucide-react";

export function HomeButton() {
  const [, setLocation] = useLocation();

  return (
    <motion.button
      onClick={() => setLocation("/")}
      aria-label="Go to Home"
      className="fixed bottom-24 right-6 z-50 flex items-center justify-center w-12 h-12 rounded-full bg-white border border-gray-200 shadow-lg text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 20, delay: 1.4 }}
      whileHover={{ scale: 1.1, boxShadow: "0 8px 24px rgba(66,133,244,0.18)" }}
      whileTap={{ scale: 0.95 }}
    >
      <Home className="w-5 h-5 text-[var(--google-blue)]" />
    </motion.button>
  );
}
