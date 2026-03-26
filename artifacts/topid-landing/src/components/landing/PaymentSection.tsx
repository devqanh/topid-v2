import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Bell, CreditCard, Building2, User, ArrowRight,
  CheckCircle2, Zap, ShieldCheck, ReceiptText,
} from "lucide-react";
import { useIsDesktop } from "@/hooks/useIsDesktop";

/* ── Zalo notification mini-replay ──────────────────────────────────────── */
const zaloMessages = [
  { text: "📚 Học phí tháng 4 của bé Minh Anh: 2.400.000₫", delay: 0 },
  { text: "⏰ Hạn thanh toán: 05/04/2025", delay: 0.5 },
  { text: "💳 Chuyển khoản: Ngân hàng cá nhân", delay: 1 },
];

function ZaloReplay({ active }: { active: boolean }) {
  return (
    <div className="mt-4 bg-[#f0f2f5] rounded-xl p-3 space-y-2 text-xs">
      <div className="flex items-center gap-1.5 mb-3">
        <div className="w-6 h-6 rounded-full bg-[#0068FF] flex items-center justify-center shrink-0">
          <span className="text-white text-[8px] font-bold">Z</span>
        </div>
        <span className="font-bold text-slate-600 text-[11px]">TopID · Zalo cá nhân</span>
        <span className="ml-auto text-slate-400 text-[10px]">Vừa xong</span>
      </div>
      {zaloMessages.map((msg, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -10, scale: 0.95 }}
          animate={active ? { opacity: 1, x: 0, scale: 1 } : { opacity: 0, x: -10, scale: 0.95 }}
          transition={{ delay: active ? msg.delay + 0.1 : 0, duration: 0.38, ease: "easeOut" }}
          className="bg-white rounded-xl rounded-tl-sm px-3 py-2 text-slate-700 shadow-sm max-w-[92%] leading-snug"
        >
          {msg.text}
        </motion.div>
      ))}
    </div>
  );
}

/* ── Invoice spark ───────────────────────────────────────────────────────── */
function InvoiceSpark({ active }: { active: boolean }) {
  const lines = ["Hóa đơn điện tử #INV-00842", "VAT: 8%  —  Mã CQT: ✓", "Trạng thái: Đã phát hành"];
  return (
    <div className="mt-4 bg-green-50 border border-green-100 rounded-xl p-3 space-y-2 text-xs">
      {lines.map((l, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 8 }}
          animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
          transition={{ delay: active ? i * 0.2 + 0.1 : 0, duration: 0.33 }}
          className="flex items-center gap-2 text-green-700 font-medium"
        >
          <CheckCircle2 className="w-3.5 h-3.5 text-green-500 shrink-0" />
          {l}
        </motion.div>
      ))}
    </div>
  );
}

/* ── Payment spark ───────────────────────────────────────────────────────── */
function PaymentSpark({ active }: { active: boolean }) {
  const methods = [
    { label: "Ngân hàng cá nhân", color: "bg-blue-100 text-blue-700" },
    { label: "Hộ kinh doanh", color: "bg-purple-100 text-purple-700" },
    { label: "Tài khoản công ty", color: "bg-orange-100 text-primary" },
  ];
  return (
    <div className="mt-4 flex flex-wrap gap-2">
      {methods.map((m, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, scale: 0.75 }}
          animate={active ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.75 }}
          transition={{ delay: active ? i * 0.15 + 0.1 : 0, duration: 0.32, type: "spring", stiffness: 220 }}
          className={`text-xs font-bold px-3 py-1.5 rounded-full ${m.color}`}
        >
          {m.label}
        </motion.span>
      ))}
    </div>
  );
}

/* ── Flow step definitions ───────────────────────────────────────────────── */
const flow = [
  {
    icon: Bell,
    iconBg: "bg-orange-100 text-primary",
    border: "border-orange-200",
    hoverRing: "hover:ring-orange-200",
    title: "Tự động báo tiền",
    desc: "Hệ thống tính học phí & gửi thông báo đến phụ huynh qua Zalo cá nhân đúng ngày",
    Extra: ZaloReplay,
  },
  {
    icon: CreditCard,
    iconBg: "bg-blue-100 text-blue-600",
    border: "border-blue-200",
    hoverRing: "hover:ring-blue-200",
    title: "Thanh toán linh hoạt",
    desc: "Nhận tiền qua tài khoản cá nhân, hộ kinh doanh hoặc tài khoản công ty",
    Extra: PaymentSpark,
  },
  {
    icon: ReceiptText,
    iconBg: "bg-green-100 text-green-600",
    border: "border-green-200",
    hoverRing: "hover:ring-green-200",
    title: "Xuất hóa đơn thuế",
    desc: "Hóa đơn điện tử lên thuế tự động — đúng quy định, không cần kế toán",
    Extra: InvoiceSpark,
  },
];

/* ── Animated connector arrow between cards ─────────────────────────────── */
function Connector({ visible }: { visible: boolean }) {
  return (
    <div className="hidden md:flex flex-col items-center justify-start pt-[52px] flex-shrink-0 w-14">
      <div className="relative w-full flex items-center">
        {/* Track */}
        <div className="absolute inset-0 h-0.5 bg-slate-200 top-1/2 -translate-y-1/2" />
        {/* Animated fill */}
        <motion.div
          className="absolute left-0 h-0.5 bg-gradient-to-r from-primary to-orange-400 top-1/2 -translate-y-1/2"
          initial={{ width: "0%" }}
          animate={visible ? { width: "100%" } : { width: "0%" }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        />
        {/* Arrow head */}
        <motion.div
          className="absolute right-0 -translate-y-1/2 top-1/2"
          initial={{ opacity: 0, x: -4 }}
          animate={visible ? { opacity: 1, x: 0 } : { opacity: 0, x: -4 }}
          transition={{ duration: 0.3, delay: 0.5 }}
        >
          <ArrowRight className="w-4 h-4 text-primary" />
        </motion.div>
      </div>
    </div>
  );
}

/* ── FlowCard ────────────────────────────────────────────────────────────── */
function FlowCard({
  step, index, connectorVisible,
}: { step: typeof flow[0]; index: number; connectorVisible: boolean }) {
  const [hovered, setHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const cardInView = useInView(cardRef, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 28 }}
      animate={cardInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.18 + 0.1, duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`group relative flex-1 bg-white rounded-2xl border ${step.border} p-7 shadow-sm
        hover:shadow-xl transition-all duration-300 cursor-default
        ring-2 ring-transparent ${step.hoverRing} hover:ring-opacity-60`}
    >
      {/* Icon + step label */}
      <div className="flex items-center justify-between mb-5">
        <motion.div
          className={`w-12 h-12 rounded-xl ${step.iconBg} flex items-center justify-center`}
          animate={hovered ? { scale: [1, 1.15, 1] } : { scale: 1 }}
          transition={{ duration: 0.4 }}
        >
          <step.icon className="w-6 h-6" />
        </motion.div>
        <span className="text-[11px] font-extrabold text-slate-300 uppercase tracking-widest">
          Bước {index + 1}
        </span>
      </div>

      <h3 className="text-lg font-extrabold text-foreground mb-2">{step.title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>

      {/* Preview — only on hover */}
      <step.Extra active={hovered} />

      {/* Mobile arrow */}
      {index < flow.length - 1 && (
        <div className="md:hidden flex justify-center mt-5">
          <ArrowRight className="w-5 h-5 text-slate-300 rotate-90" />
        </div>
      )}
    </motion.div>
  );
}

/* ── Account types + perks data ─────────────────────────────────────────── */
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
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const isDesktop = useIsDesktop();

  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 to-orange-50/40 relative overflow-hidden">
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

        {/* Flow — flex on desktop (cards + connectors), grid on mobile */}
        <div ref={ref}>
          {/* Desktop: flex row with explicit connectors */}
          <div className="hidden md:flex items-start gap-0 mb-14">
            {flow.map((step, i) => (
              <div key={i} className="contents">
                <FlowCard step={step} index={i} connectorVisible={inView} />
                {i < flow.length - 1 && <Connector visible={inView} />}
              </div>
            ))}
          </div>

          {/* Mobile: stacked grid */}
          <div className="md:hidden grid grid-cols-1 gap-6 mb-14">
            {flow.map((step, i) => (
              <FlowCard key={i} step={step} index={i} connectorVisible={inView} />
            ))}
          </div>
        </div>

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
