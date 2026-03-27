import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, ChevronRight } from "lucide-react";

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
  colorClass,
  rippleClass,
  shadowClass,
  bobDelay = "0s",
  children,
}: {
  href: string;
  tooltip: string;
  colorClass: string;
  rippleClass: string;
  shadowClass: string;
  bobDelay?: string;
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

      {/* CSS bob wrapper — GPU only */}
      <div
        className="btn-bob"
        style={{ animationDelay: bobDelay }}
      >
        <a
          href={href}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel="noreferrer"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className={`relative flex items-center justify-center w-11 h-11 md:w-14 md:h-14 rounded-full text-white ${colorClass} ${shadowClass} active:scale-90 transition-transform`}
        >
          {/* CSS ripple rings — compositor thread, zero JS cost */}
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={`btn-ripple ${rippleClass}`}
              style={{ animationDelay: `${i * 0.6}s` }}
            />
          ))}
          <div className="relative z-10">{children}</div>
        </a>
      </div>
    </div>
  );
}

/* ─── Phone icon with CSS shake ─────────────────────────────────────────── */
function PhoneShake() {
  return (
    <span
      style={{
        display: "inline-flex",
        animation: "phone-shake 0.7s ease-in-out infinite",
        animationPlayState: "running",
      }}
    >
      <Phone className="w-6 h-6" fill="white" />
    </span>
  );
}

export default function StickyCall() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => { if (window.scrollY > 100) setVisible(true); };
    window.addEventListener("scroll", onScroll, { passive: true });
    const timer = setTimeout(() => setVisible(true), 4000);
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(timer);
    };
  }, []);

  return (
    <>
      {/* Phone shake keyframe — injected once */}
      <style>{`
        @keyframes phone-shake {
          0%,100% { transform: rotate(0deg); }
          15%      { transform: rotate(-15deg); }
          30%      { transform: rotate(15deg); }
          45%      { transform: rotate(-10deg); }
          60%      { transform: rotate(10deg); }
          75%      { transform: rotate(0deg); }
        }
        .phone-icon { animation: phone-shake 0.7s ease-in-out 0s infinite; animation-play-state: running; }
        /* pause shake, replay every 3.2s */
        @keyframes phone-shake-cycle {
          0%,19%   { transform: rotate(0); }
          20%      { transform: rotate(-15deg); }
          26%      { transform: rotate(15deg); }
          32%      { transform: rotate(-10deg); }
          38%      { transform: rotate(10deg); }
          44%,100% { transform: rotate(0); }
        }
      `}</style>

      <AnimatePresence>
        {visible && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 40 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="fixed bottom-20 md:bottom-6 right-4 md:right-6 z-50 flex flex-col gap-3"
          >
            {/* Zalo */}
            <StickyButton
              href="http://zalo.me/0327239691"
              tooltip="Chat Zalo tư vấn"
              colorClass="bg-[#0068FF]"
              rippleClass="bg-blue-500"
              shadowClass="shadow-2xl shadow-blue-500/40"
              bobDelay="0.4s"
            >
              <ZaloIcon className="w-6 h-6 md:w-8 md:h-8" />
            </StickyButton>

            {/* Phone */}
            <StickyButton
              href="tel:0327239691"
              tooltip="Gọi ngay 032.723.9691"
              colorClass="bg-primary"
              rippleClass="bg-orange-400"
              shadowClass="shadow-2xl shadow-orange-400/40"
              bobDelay="0s"
            >
              <span
                className="relative z-10"
                style={{ animation: "phone-shake-cycle 3.2s ease-in-out infinite", willChange: "transform" }}
              >
                <Phone className="w-4 h-4 md:w-6 md:h-6" fill="white" />
              </span>
            </StickyButton>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile-only sticky CTA bar */}
      <AnimatePresence>
        {visible && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 28, delay: 0.1 }}
            className="md:hidden fixed bottom-0 left-0 right-0 z-40 px-4 pb-4 pt-2"
            style={{ background: "linear-gradient(to top, rgba(255,255,255,0.98) 70%, transparent)" }}
          >
            <button
              onClick={() => {
                const el = document.getElementById("cta");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="w-full flex items-center justify-center gap-2 bg-primary text-white font-bold text-sm py-3 rounded-xl shadow-[0_4px_20px_0_rgba(249,115,22,0.4)] active:scale-95 transition-transform"
            >
              <span>Nhận tư vấn miễn phí</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
