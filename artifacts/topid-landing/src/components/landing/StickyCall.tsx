import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone } from "lucide-react";

function ZaloIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="48" height="48" rx="24" fill="#0068FF" />
      <text x="50%" y="54%" dominantBaseline="middle" textAnchor="middle" fill="white" fontSize="22" fontWeight="bold" fontFamily="Arial, sans-serif">Z</text>
    </svg>
  );
}

function StickyButton({
  href,
  tooltip,
  color,
  rippleColor,
  shadowColor,
  delay = 0,
  children,
}: {
  href: string;
  tooltip: string;
  color: string;
  rippleColor: string;
  shadowColor: string;
  delay?: number;
  children: React.ReactNode;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div className="flex items-center gap-3 justify-end">
      <AnimatePresence>
        {hovered && (
          <motion.a
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel="noreferrer"
            initial={{ opacity: 0, x: 12, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 12, scale: 0.9 }}
            transition={{ duration: 0.18 }}
            className="bg-slate-900 text-white text-sm font-semibold px-4 py-2 rounded-full shadow-xl whitespace-nowrap"
          >
            {tooltip}
          </motion.a>
        )}
      </AnimatePresence>

      <motion.a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel="noreferrer"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className={`relative flex items-center justify-center w-14 h-14 rounded-full text-white ${color} ${shadowColor}`}
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut", delay }}
        whileTap={{ scale: 0.9 }}
      >
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className={`absolute inset-0 rounded-full ${rippleColor}`}
            initial={{ scale: 1, opacity: 0.5 }}
            animate={{ scale: 2.2, opacity: 0 }}
            transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.6, ease: "easeOut" }}
          />
        ))}
        <div className="relative z-10">{children}</div>
      </motion.a>
    </div>
  );
}

export default function StickyCall() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Show after scroll > 100px
    const onScroll = () => {
      if (window.scrollY > 100) setVisible(true);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    // Fallback: show after 4s regardless of scroll
    const timer = setTimeout(() => setVisible(true), 4000);
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(timer);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 40 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="fixed bottom-6 right-6 z-50 flex flex-col gap-3"
        >
          {/* Zalo button */}
          <StickyButton
            href="http://zalo.me/0327239691"
            tooltip="Chat Zalo tư vấn"
            color="bg-[#0068FF]"
            rippleColor="bg-blue-500"
            shadowColor="shadow-2xl shadow-blue-500/40"
            delay={0.4}
          >
            <ZaloIcon className="w-8 h-8" />
          </StickyButton>

          {/* Call button */}
          <StickyButton
            href="tel:0327239691"
            tooltip="Gọi ngay 032.723.9691"
            color="bg-primary"
            rippleColor="bg-primary"
            shadowColor="shadow-2xl shadow-orange-400/40"
            delay={0}
          >
            <motion.div
              animate={{ rotate: [0, -15, 15, -10, 10, 0] }}
              transition={{ duration: 0.7, repeat: Infinity, repeatDelay: 2.5 }}
            >
              <Phone className="w-6 h-6" fill="white" />
            </motion.div>
          </StickyButton>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
