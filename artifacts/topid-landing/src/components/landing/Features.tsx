import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BarChart3, Users, Calendar, Wallet, MessageCircle, CheckCircle2 } from "lucide-react";
import { useIsDesktop } from "@/hooks/useIsDesktop";
import logoSrc from "@/assets/logo.png";

const featureCategories = [
  {
    icon: Wallet,
    title: "Quản trị tài chính",
    color: "bg-blue-500",
    lightColor: "bg-blue-50 text-blue-600",
    borderColor: "border-blue-400",
    items: [
      "Báo cáo doanh thu real-time",
      "Hóa đơn điện tử chuẩn Thuế",
      "Đối soát giao dịch tự động",
      "Sổ kế toán chuẩn quy định",
    ],
  },
  {
    icon: Users,
    title: "Tuyển sinh & CRM",
    color: "bg-primary",
    lightColor: "bg-orange-50 text-primary",
    borderColor: "border-primary",
    items: [
      "Tích hợp lead từ Facebook, Zalo",
      "01 Zalo dùng chung cho đội sale",
      "Tự động hẹn lịch chăm sóc",
      "Lưu trữ lịch sử trao đổi",
    ],
  },
  {
    icon: Calendar,
    title: "Giảng dạy & Vận hành",
    color: "bg-green-500",
    lightColor: "bg-green-50 text-green-600",
    borderColor: "border-green-400",
    items: [
      "Thời khóa biểu đa chiều",
      "Điểm danh QR / Face ID",
      "Đánh giá học viên 360°",
      "Thi trắc nghiệm trên điện thoại",
    ],
  },
  {
    icon: BarChart3,
    title: "Hiệu suất trung tâm",
    color: "bg-purple-500",
    lightColor: "bg-purple-50 text-purple-600",
    borderColor: "border-purple-400",
    items: [
      "Dashboard tổng quan",
      "Đo lường hiệu quả sale",
      "Phân tích kênh marketing",
      "Phân quyền nhân sự rõ ràng",
    ],
  },
  {
    icon: MessageCircle,
    title: "Chăm sóc phụ huynh",
    color: "bg-teal-500",
    lightColor: "bg-teal-50 text-teal-600",
    borderColor: "border-teal-400",
    items: [
      "Tự động kết bạn Zalo",
      "Thông báo điểm danh hàng ngày",
      "Gửi hóa đơn & QR thanh toán",
      "Chúc mừng sinh nhật học viên",
    ],
  },
  {
    icon: Wallet,
    title: "Thu học phí thông minh",
    color: "bg-amber-500",
    lightColor: "bg-yellow-50 text-yellow-600",
    borderColor: "border-yellow-400",
    items: [
      "Thiết lập học phí linh hoạt",
      "QR thanh toán tự động",
      "Nhắc phí qua Zalo",
      "Xuất hóa đơn điện tử chuẩn thuế",
    ],
  },
];

const CX = 310;
const CY = 310;
const R = 210;
const N = featureCategories.length;

function getPos(i: number) {
  const angle = ((i * 360) / N - 90) * (Math.PI / 180);
  return { x: CX + R * Math.cos(angle), y: CY + R * Math.sin(angle) };
}

export default function Features() {
  const [active, setActive] = useState(0);
  const isDesktop = useIsDesktop();

  useEffect(() => {
    const id = setInterval(() => setActive(p => (p + 1) % N), 4000);
    return () => clearInterval(id);
  }, []);

  const activeFeature = featureCategories[active];

  return (
    <section id="features" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-primary font-bold tracking-wider uppercase text-sm mb-2 block">
            Tính năng cốt lõi
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Hệ thống quản lý <span className="text-primary">toàn diện</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Tất cả những gì trung tâm cần để vận hành hiệu quả — trong một nền tảng duy nhất.
          </p>
        </motion.div>

        {/* ── DESKTOP: Wheel layout ── */}
        {isDesktop ? (
          <div className="flex flex-col items-center gap-10">
            <div className="relative" style={{ width: 620, height: 620 }}>

              {/* Orbit ring */}
              <svg className="absolute inset-0" width="620" height="620" viewBox="0 0 620 620">
                <circle
                  cx={CX} cy={CY} r={R}
                  fill="none"
                  stroke="#f1f5f9"
                  strokeWidth="1.5"
                  strokeDasharray="6 5"
                />
                {/* Connecting lines */}
                {featureCategories.map((_, i) => {
                  const { x, y } = getPos(i);
                  const isActive = active === i;
                  return (
                    <line
                      key={i}
                      x1={CX} y1={CY} x2={x} y2={y}
                      stroke={isActive ? "#f97316" : "#e2e8f0"}
                      strokeWidth={isActive ? 2 : 1.5}
                      strokeDasharray={isActive ? "none" : "5 4"}
                      style={{ transition: "stroke 0.4s, stroke-width 0.4s" }}
                    />
                  );
                })}
              </svg>

              {/* Center logo */}
              <div
                className="absolute z-20 flex items-center justify-center rounded-full bg-white shadow-xl border-2 border-orange-100"
                style={{
                  width: 148,
                  height: 148,
                  left: CX,
                  top: CY,
                  transform: "translate(-50%, -50%)",
                }}
              >
                <img src={logoSrc} alt="TopID" className="w-24 object-contain" />
              </div>

              {/* Feature nodes */}
              {featureCategories.map((f, i) => {
                const { x, y } = getPos(i);
                const isActive = active === i;
                return (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    style={{ left: x, top: y, transform: "translate(-50%, -50%)" }}
                    className="absolute z-10 flex flex-col items-center gap-2 focus:outline-none group"
                  >
                    {/* Node circle */}
                    <motion.div
                      animate={isActive ? { scale: 1.18 } : { scale: 1 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-md transition-colors duration-300
                        ${isActive ? `${f.color} text-white shadow-lg` : "bg-white text-slate-400 group-hover:text-primary group-hover:bg-orange-50"}`}
                    >
                      <f.icon className="w-7 h-7" />
                    </motion.div>
                    {/* Label */}
                    <span
                      className={`text-[11px] font-extrabold text-center leading-tight w-20 transition-colors duration-300
                        ${isActive ? "text-primary" : "text-slate-500 group-hover:text-primary"}`}
                    >
                      {f.title}
                    </span>
                    {/* Active ring pulse */}
                    {isActive && (
                      <motion.div
                        className={`absolute inset-0 rounded-2xl border-2 ${f.borderColor}`}
                        style={{ width: 64, height: 64, top: 0, left: "50%", transform: "translateX(-50%)" }}
                        animate={{ opacity: [1, 0], scale: [1, 1.5] }}
                        transition={{ duration: 1.2, repeat: Infinity }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Feature detail panel */}
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className={`w-full max-w-2xl bg-white border-2 rounded-2xl p-8 shadow-md ${activeFeature.borderColor}`}
              >
                <div className="flex items-center gap-4 mb-5">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${activeFeature.color} text-white shadow`}>
                    <activeFeature.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-extrabold text-foreground">{activeFeature.title}</h3>
                </div>
                <ul className="grid grid-cols-2 gap-3">
                  {activeFeature.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
                {/* Progress dots */}
                <div className="flex justify-center gap-2 mt-6">
                  {featureCategories.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActive(i)}
                      className={`h-1.5 rounded-full transition-all duration-300 ${active === i ? "w-6 bg-primary" : "w-2 bg-slate-200"}`}
                    />
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        ) : (
          /* ── MOBILE: Simple grid ── */
          <div className="grid grid-cols-2 gap-4">
            {featureCategories.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.45 }}
                className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm"
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${f.lightColor}`}>
                  <f.icon className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-extrabold text-foreground mb-2">{f.title}</h3>
                <ul className="space-y-1">
                  {f.items.map((item, j) => (
                    <li key={j} className="flex items-start gap-1.5 text-xs text-muted-foreground">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary/60 shrink-0 mt-1" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
