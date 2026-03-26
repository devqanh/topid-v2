import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Bell, CreditCard, Building2, User, FileText, ArrowRight,
  CheckCircle2, Zap, ShieldCheck, ReceiptText,
} from "lucide-react";
import { useIsDesktop } from "@/hooks/useIsDesktop";

const flow = [
  {
    icon: Bell,
    color: "bg-orange-100 text-primary",
    borderColor: "border-orange-200",
    title: "Tự động báo tiền",
    desc: "Hệ thống tính học phí & gửi thông báo đến phụ huynh qua Zalo / SMS đúng ngày",
  },
  {
    icon: CreditCard,
    color: "bg-blue-100 text-blue-600",
    borderColor: "border-blue-200",
    title: "Thanh toán linh hoạt",
    desc: "Nhận tiền qua tài khoản cá nhân, hộ kinh doanh hoặc tài khoản công ty",
  },
  {
    icon: ReceiptText,
    color: "bg-green-100 text-green-600",
    borderColor: "border-green-200",
    title: "Xuất hóa đơn thuế",
    desc: "Hóa đơn điện tử lên thuế tự động — đúng quy định, không cần kế toán",
  },
];

const accountTypes = [
  { icon: User, label: "Tài khoản cá nhân", sub: "Chủ trung tâm cá nhân" },
  { icon: Building2, label: "Hộ kinh doanh", sub: "Đăng ký hộ kinh doanh" },
  { icon: Building2, label: "Công ty / DN", sub: "Doanh nghiệp đã thành lập" },
];

const perks = [
  "Nhắc đóng tiền tự động — không cần gọi điện từng phụ huynh",
  "Xác nhận thanh toán realtime, cập nhật vào hệ thống ngay lập tức",
  "Báo cáo doanh thu chi tiết theo tháng, lớp học, giáo viên",
  "Xuất hóa đơn VAT điện tử đúng chuẩn Bộ Tài chính",
  "Tích hợp ví điện tử, chuyển khoản ngân hàng, tiền mặt",
];

export default function PaymentSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const isDesktop = useIsDesktop();

  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 to-orange-50/40 relative overflow-hidden">
      {/* Decorative blobs */}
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

        {/* Flow steps */}
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14 relative">
          {/* Connector line — desktop */}
          {isDesktop && (
            <div className="hidden md:block absolute top-10 left-[20%] right-[20%] h-0.5 bg-slate-200 z-0 overflow-hidden">
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-primary via-orange-400 to-green-400 origin-left"
                initial={{ scaleX: 0 }}
                animate={inView ? { scaleX: 1 } : {}}
                transition={{ duration: 1.1, delay: 0.3, ease: "easeInOut" }}
              />
            </div>
          )}

          {flow.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.2 + 0.2, duration: 0.5 }}
              className={`relative z-10 bg-white rounded-2xl border ${step.borderColor} p-7 shadow-sm hover:shadow-md transition-shadow`}
            >
              <div className={`w-12 h-12 rounded-xl ${step.color} flex items-center justify-center mb-5`}>
                <step.icon className="w-6 h-6" />
              </div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Bước {i + 1}</span>
              </div>
              <h3 className="text-lg font-extrabold text-foreground mb-2">{step.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>

              {/* Connector arrow — mobile only */}
              {i < flow.length - 1 && (
                <div className="md:hidden flex justify-center mt-6">
                  <ArrowRight className="w-5 h-5 text-slate-300 rotate-90" />
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Bottom — account types + perks */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">

          {/* Account types */}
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

          {/* Perks list + CTA */}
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
