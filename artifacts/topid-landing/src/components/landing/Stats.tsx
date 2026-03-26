import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useCountUp } from "@/hooks/useCountUp";
import { useIsDesktop } from "@/hooks/useIsDesktop";

const statData = [
  { raw: 230, suffix: "+", label: "Trung tâm đang sử dụng", display: "230+" },
  { raw: 7680, suffix: "+", label: "Học viên được quản lý", display: "7,680+" },
  { raw: 76800, suffix: "+", label: "Hóa đơn đã xử lý", display: "76,800+" },
  { raw: 25, prefix: "+", suffix: "%", label: "Tăng trưởng doanh thu TB", display: "+25%" },
];

function StatItem({ item, index, animate }: { item: typeof statData[0]; index: number; animate: boolean }) {
  const count = useCountUp(item.raw, 1800, animate);

  const formatted = animate
    ? (item.prefix ?? "") +
      (item.raw >= 1000 ? count.toLocaleString("en-US") : count) +
      item.suffix
    : item.display;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.12, duration: 0.55, ease: "easeOut" }}
      className="text-center px-4"
    >
      <div className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-2 drop-shadow-md tabular-nums">
        {formatted}
      </div>
      <div className="text-orange-100 font-medium text-sm md:text-base">{item.label}</div>
    </motion.div>
  );
}

export default function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const isDesktop = useIsDesktop();

  return (
    <section ref={ref} className="py-20 bg-primary relative overflow-hidden">
      {/* animated dot grid */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "30px 30px",
        }}
      />

      {/* Desktop-only: floating blobs */}
      {isDesktop && (
        <>
          <motion.div
            className="absolute -top-16 -left-16 w-64 h-64 bg-white/10 rounded-full blur-3xl"
            animate={{ y: [0, -20, 0], scale: [1, 1.05, 1] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute -bottom-16 -right-16 w-80 h-80 bg-white/10 rounded-full blur-3xl"
            animate={{ y: [0, 20, 0], scale: [1, 1.08, 1] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          />
        </>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 divide-x divide-white/20">
          {statData.map((item, index) => (
            <StatItem
              key={index}
              item={item}
              index={index}
              animate={isDesktop && inView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
