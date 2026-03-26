import { useRef, useState, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Bell, CreditCard, Building2, User, ArrowRight,
  CheckCircle2, Zap, ShieldCheck, ReceiptText,
} from "lucide-react";
import { useIsDesktop } from "@/hooks/useIsDesktop";

/* ── Zalo preview panel ──────────────────────────────────────────────────── */
const zaloMessages = [
  { text: "📚 Học phí tháng 4 của bé Minh Anh: 2.400.000₫", delay: 0 },
  { text: "⏰ Hạn thanh toán: 05/04/2025", delay: 0.45 },
  { text: "💳 Chuyển khoản: Ngân hàng cá nhân", delay: 0.9 },
];

function ZaloPanel() {
  return (
    <div className="w-full">
      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">
        Tin nhắn Zalo cá nhân gửi đến phụ huynh
      </p>
      <div className="bg-[#f0f2f5] rounded-2xl p-4 space-y-2.5">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-full bg-[#0068FF] flex items-center justify-center shrink-0">
            <span className="text-white text-[10px] font-extrabold">Z</span>
          </div>
          <div>
            <p className="text-xs font-extrabold text-slate-700">TopID · Zalo cá nhân</p>
            <p className="text-[10px] text-slate-400">Vừa xong</p>
          </div>
        </div>
        {zaloMessages.map((msg, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -14, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ delay: msg.delay, duration: 0.4, ease: "easeOut" }}
            className="bg-white rounded-2xl rounded-tl-sm px-4 py-3 text-sm text-slate-700 shadow-sm max-w-[88%] leading-snug"
          >
            {msg.text}
          </motion.div>
        ))}
      </div>
      <div className="mt-5 grid grid-cols-3 gap-3">
        {["Đã gửi 24/25", "Đã đọc 20/25", "Đã thanh toán 18"].map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3 + i * 0.12, duration: 0.35 }}
            className="bg-orange-50 border border-orange-100 rounded-xl px-3 py-2.5 text-center"
          >
            <p className="text-xs font-extrabold text-primary">{s}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ── Payment panel ───────────────────────────────────────────────────────── */
const payMethods = [
  { label: "Ngân hàng cá nhân", color: "bg-blue-50 border-blue-200 text-blue-700", icon: "🏦" },
  { label: "Hộ kinh doanh", color: "bg-purple-50 border-purple-200 text-purple-700", icon: "🏪" },
  { label: "Tài khoản công ty", color: "bg-orange-50 border-orange-200 text-primary", icon: "🏢" },
];

function PaymentPanel() {
  return (
    <div className="w-full">
      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">
        Nhận tiền qua mọi loại tài khoản
      </p>
      <div className="space-y-3">
        {payMethods.map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.18, duration: 0.4, ease: "easeOut" }}
            className={`flex items-center gap-4 border rounded-xl px-5 py-4 ${m.color}`}
          >
            <span className="text-2xl">{m.icon}</span>
            <span className="font-extrabold text-sm">{m.label}</span>
            <CheckCircle2 className="w-5 h-5 text-green-500 ml-auto shrink-0" />
          </motion.div>
        ))}
      </div>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.4 }}
        className="mt-5 bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 flex items-center gap-3"
      >
        <div className="w-9 h-9 rounded-full bg-green-100 flex items-center justify-center shrink-0">
          <CheckCircle2 className="w-5 h-5 text-green-500" />
        </div>
        <div>
          <p className="text-sm font-extrabold text-slate-700">Xác nhận thanh toán realtime</p>
          <p className="text-xs text-muted-foreground">Cập nhật ngay vào hệ thống khi nhận tiền</p>
        </div>
      </motion.div>
    </div>
  );
}

/* ── Invoice panel ───────────────────────────────────────────────────────── */
const invoiceLines = [
  { label: "Số hóa đơn", value: "#INV-00842" },
  { label: "Đơn vị", value: "Trung tâm Anh ngữ ABC" },
  { label: "Thuế suất VAT", value: "8%" },
  { label: "Mã CQT", value: "✓ Đã xác nhận" },
  { label: "Trạng thái", value: "🟢 Đã phát hành" },
];

function InvoicePanel() {
  return (
    <div className="w-full">
      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">
        Hóa đơn điện tử xuất lên thuế tự động
      </p>
      <div className="bg-white border border-green-100 rounded-2xl overflow-hidden shadow-sm">
        <div className="bg-green-500 px-5 py-3 flex items-center gap-2">
          <ReceiptText className="w-4 h-4 text-white" />
          <span className="text-white text-sm font-extrabold">Hóa đơn điện tử VAT</span>
        </div>
        <div className="divide-y divide-slate-100">
          {invoiceLines.map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.15, duration: 0.35 }}
              className="flex items-center justify-between px-5 py-3"
            >
              <span className="text-xs text-slate-500">{line.label}</span>
              <span className="text-sm font-extrabold text-slate-700">{line.value}</span>
            </motion.div>
          ))}
        </div>
      </div>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.9, duration: 0.4 }}
        className="mt-4 flex items-center gap-2 text-xs text-green-600 font-bold bg-green-50 border border-green-100 rounded-xl px-4 py-3"
      >
        <CheckCircle2 className="w-4 h-4 shrink-0" />
        Đúng chuẩn Bộ Tài chính — không cần kế toán
      </motion.div>
    </div>
  );
}

/* ── Steps config ────────────────────────────────────────────────────────── */
const steps = [
  {
    icon: Bell,
    iconBg: "bg-orange-100 text-primary",
    activeBorder: "border-orange-400",
    activeBg: "bg-orange-50",
    dot: "bg-primary",
    title: "Tự động báo tiền",
    desc: "Hệ thống tính học phí & gửi thông báo đến phụ huynh qua Zalo cá nhân đúng ngày",
    Panel: ZaloPanel,
  },
  {
    icon: CreditCard,
    iconBg: "bg-blue-100 text-blue-600",
    activeBorder: "border-blue-400",
    activeBg: "bg-blue-50",
    dot: "bg-blue-500",
    title: "Thanh toán linh hoạt",
    desc: "Nhận tiền qua tài khoản cá nhân, hộ kinh doanh hoặc tài khoản công ty",
    Panel: PaymentPanel,
  },
  {
    icon: ReceiptText,
    iconBg: "bg-green-100 text-green-600",
    activeBorder: "border-green-400",
    activeBg: "bg-green-50",
    dot: "bg-green-500",
    title: "Xuất hóa đơn thuế",
    desc: "Hóa đơn điện tử lên thuế tự động — đúng quy định, không cần kế toán",
    Panel: InvoicePanel,
  },
];

/* ── Account + perks ─────────────────────────────────────────────────────── */
const accountTypes = [
  { icon: User, label: "Tài khoản cá nhân", sub: "Chủ trung tâm cá nhân" },
  { icon: Building2, label: "Hộ kinh doanh", sub: "Đăng ký hộ kinh doanh" },
  { icon: Building2, label: "Công ty / DN", sub: "Doanh nghiệp đã thành lập" },
];

const perks = [
  "Nhắc đóng tiền tự động qua Zalo cá nhân — không cần gọi điện từng phụ huynh",
  "Xác nhận thanh toán realtime, cập nhật vào hệ thống ngay lập tức",
  "Báo cáo doanh thu chi tiết theo tháng, lớp học, giáo viên",
  "Xuất hóa đơn VAT điện tử đúng chuẩn Bộ Tài chính",
  "Tích hợp ví điện tử, chuyển khoản ngân hàng, tiền mặt",
];

/* ── Main section ────────────────────────────────────────────────────────── */
export default function PaymentSection() {
  const [active, setActive] = useState(0);
  const isDesktop = useIsDesktop();

  // Auto-cycle every 4s
  useEffect(() => {
    const id = setInterval(() => setActive(p => (p + 1) % steps.length), 8000);
    return () => clearInterval(id);
  }, []);

  const ActivePanel = steps[active].Panel;

  return (
    <section id="payment" className="py-20 bg-gradient-to-br from-slate-50 to-orange-50/40 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-orange-100/40 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <div className="inline-flex items-center gap-2 bg-orange-50 border border-orange-200 text-primary text-xs font-bold px-4 py-1.5 rounded-full mb-5 uppercase tracking-widest">
            <Zap className="w-3.5 h-3.5" />
            Tự động hóa tài chính
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground leading-tight mb-4">
            Thu học phí tự động —{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-400">
              không cần nhắc, không sót tiền
            </span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Từ thông báo học phí, nhận thanh toán đến xuất hóa đơn thuế — toàn bộ quy trình chạy
            tự động. Trung tâm chỉ việc kiểm tra báo cáo.
          </p>
        </motion.div>

        {/* Tab showcase */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="grid lg:grid-cols-5 gap-6 mb-14 items-stretch"
        >
          {/* Left — step list */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            {steps.map((step, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`text-left rounded-2xl border-2 px-6 py-5 transition-all duration-300 cursor-pointer group
                  ${active === i
                    ? `${step.activeBorder} ${step.activeBg} shadow-md`
                    : "border-slate-100 bg-white hover:border-slate-200 hover:shadow-sm"
                  }`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0
                    ${active === i ? step.iconBg : "bg-slate-100 text-slate-400"} transition-colors duration-300`}>
                    <step.icon className="w-5 h-5" />
                  </div>
                  <div className="flex items-center gap-2 ml-auto">
                    <span className="text-[10px] font-extrabold text-slate-300 uppercase tracking-widest">
                      Bước {i + 1}
                    </span>
                    {active === i && (
                      <motion.span
                        layoutId="activeDot"
                        className={`w-2 h-2 rounded-full ${step.dot}`}
                      />
                    )}
                  </div>
                </div>
                <p className={`font-extrabold text-sm mb-1 transition-colors duration-300
                  ${active === i ? "text-foreground" : "text-slate-500"}`}>
                  {step.title}
                </p>
                <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
                  {step.desc}
                </p>
                {/* Progress bar for active */}
                {active === i && (
                  <div className="mt-3 h-0.5 bg-white/60 rounded-full overflow-hidden">
                    <motion.div
                      className={`h-full ${step.dot} origin-left`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 8, ease: "linear" }}
                      key={active}
                    />
                  </div>
                )}
              </button>
            ))}
          </div>

          {/* Right — animated preview panel */}
          <div className="lg:col-span-3 bg-white rounded-2xl border border-slate-100 shadow-sm p-8 flex items-start min-h-[420px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.98 }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                className="w-full"
              >
                <ActivePanel />
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Bottom — account types + perks */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            <h3 className="text-xl font-extrabold text-foreground mb-2">
              Nhận tiền qua <span className="text-primary">mọi loại tài khoản</span>
            </h3>
            <p className="text-muted-foreground text-sm mb-6">
              Dù trung tâm bạn hoạt động dưới hình thức nào — TopID đều hỗ trợ.
            </p>
            <div className="space-y-3">
              {accountTypes.map((acc, i) => (
                <motion.div
                  key={i}
                  initial={isDesktop ? { opacity: 0, x: -16 } : {}}
                  whileInView={isDesktop ? { opacity: 1, x: 0 } : {}}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12, duration: 0.4 }}
                  className="flex items-center gap-4 bg-white border border-slate-100 rounded-xl px-5 py-4 shadow-sm"
                >
                  <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center shrink-0">
                    <acc.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-bold text-foreground text-sm">{acc.label}</p>
                    <p className="text-xs text-muted-foreground">{acc.sub}</p>
                  </div>
                  <CheckCircle2 className="w-5 h-5 text-green-500 ml-auto shrink-0" />
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            <div className="bg-white border border-orange-100 rounded-2xl p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-extrabold text-foreground">Toàn bộ quy trình tự động</p>
                  <p className="text-xs text-muted-foreground">Từ thông báo → thu tiền → xuất hóa đơn</p>
                </div>
              </div>
              <ul className="space-y-3 mb-8">
                {perks.map((p, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    {p}
                  </li>
                ))}
              </ul>
              <Button
                onClick={() => { const el = document.getElementById("cta"); if (el) el.scrollIntoView({ behavior: "smooth" }); }}
                className="w-full h-12 text-base font-bold bg-primary hover:bg-primary/90 text-white rounded-xl shadow-lg shadow-orange-200 hover:-translate-y-0.5 transition-all duration-300"
              >
                Dùng thử thu học phí tự động
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
