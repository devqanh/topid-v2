import React, { useRef, useState, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  GraduationCap, Clock, CheckCircle2, ArrowRight,
  Brain, MessageCircle, Phone, Smartphone,
  X, Zap, TrendingUp, Star,
  DollarSign, QrCode, UserCheck, Calculator, BadgeCheck, AlertCircle
} from "lucide-react";
import { useIsDesktop } from "@/hooks/useIsDesktop";

/* ─── Live Chat replay animation ─────────────────────────────────────────── */
type ChatMsg = { from: "parent" | "ai"; text: string; time: string };

function LiveChat({ messages }: { messages: ChatMsg[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: false, margin: "-80px" });
  const [visible, setVisible] = useState(0);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    if (!inView) { setVisible(0); setTyping(false); return; }
    let cancelled = false;
    async function play() {
      setVisible(0);
      setTyping(false);
      for (let i = 0; i < messages.length; i++) {
        if (cancelled) return;
        if (messages[i].from === "ai") {
          setTyping(true);
          await new Promise(r => setTimeout(r, 1100));
          if (cancelled) return;
          setTyping(false);
        } else {
          await new Promise(r => setTimeout(r, 500));
        }
        if (cancelled) return;
        setVisible(v => v + 1);
        await new Promise(r => setTimeout(r, messages[i].from === "ai" ? 1400 : 700));
      }
    }
    play();
    return () => { cancelled = true; };
  }, [inView]);

  return (
    <div ref={ref} className="bg-[#ece5dd] p-4 min-h-[300px] space-y-3 overflow-hidden">
      <AnimatePresence>
        {messages.slice(0, visible).map((msg, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 14, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className={`flex ${msg.from === "parent" ? "justify-end" : "justify-start"}`}
          >
            <div className={`max-w-[80%] rounded-xl px-4 py-2.5 text-sm shadow-sm whitespace-pre-line ${
              msg.from === "parent"
                ? "bg-[#dcf8c6] text-slate-800 rounded-br-sm"
                : "bg-white text-slate-800 rounded-bl-sm"
            }`}>
              {msg.text}
              <p className="text-[10px] mt-1 text-slate-400 text-right">{msg.time}</p>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
      {/* Typing indicator */}
      {typing && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="flex justify-start"
        >
          <div className="bg-white rounded-xl px-4 py-3 shadow-sm flex gap-1 items-center">
            {[0, 1, 2].map(d => (
              <motion.span
                key={d}
                className="w-2 h-2 bg-slate-400 rounded-full inline-block"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 0.6, repeat: Infinity, delay: d * 0.15 }}
              />
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}

/* ─── Animated Call Center Mockup ─────────────────────────────────────────── */
function CallCenterMockup({ sources }: { sources: { label: string; sub: string }[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: false, margin: "-80px" });
  const [active, setActive] = useState(-1);
  const [flow, setFlow] = useState(false);

  useEffect(() => {
    if (!inView) { setActive(-1); setFlow(false); return; }
    let cancelled = false;
    async function cycle() {
      while (!cancelled) {
        for (let i = 0; i < sources.length; i++) {
          if (cancelled) return;
          setActive(i);
          setFlow(false);
          await new Promise(r => setTimeout(r, 500));
          if (cancelled) return;
          setFlow(true);
          await new Promise(r => setTimeout(r, 700));
        }
        setActive(-1);
        setFlow(false);
        await new Promise(r => setTimeout(r, 1000));
      }
    }
    cycle();
    return () => { cancelled = true; };
  }, [inView, sources.length]);

  return (
    <div ref={ref} className="bg-slate-900 rounded-2xl p-8 text-white shadow-2xl shadow-slate-300">
      <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-6">Đấu nối nhiều số về 1 tổng đài</p>
      <div className="grid grid-cols-2 gap-3 mb-6">
        {sources.map((s, i) => (
          <motion.div
            key={i}
            animate={active === i ? {
              backgroundColor: "rgba(249,115,22,0.15)",
              borderColor: "rgba(249,115,22,0.6)",
              scale: 1.03,
            } : {
              backgroundColor: "rgb(30,41,59)",
              borderColor: "rgb(51,65,85)",
              scale: 1,
            }}
            transition={{ duration: 0.3 }}
            className="rounded-xl p-3 border border-slate-700"
          >
            <p className="font-bold text-white text-sm">{s.label}</p>
            <p className="text-slate-400 text-xs">{s.sub}</p>
            {active === i && (
              <motion.div
                className="mt-1 flex items-center gap-1"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                <span className="text-[10px] text-primary">Đang kết nối</span>
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Flow arrow */}
      <div className="flex items-center gap-3 mb-6 relative h-6">
        <div className="flex-1 relative h-0.5 bg-slate-700 overflow-hidden rounded-full">
          <AnimatePresence>
            {flow && (
              <motion.div
                key="flow"
                className="absolute inset-y-0 left-0 w-full bg-gradient-to-r from-primary/0 via-primary to-primary/0"
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.55, ease: "easeInOut" }}
              />
            )}
          </AnimatePresence>
        </div>
        <motion.div
          animate={flow ? { x: [0, 4, 0], color: "#f97316" } : { color: "#64748b" }}
          transition={{ duration: 0.4 }}
        >
          <ArrowRight className="w-4 h-4" />
        </motion.div>
      </div>

      {/* Hotline */}
      <motion.div
        animate={flow ? {
          boxShadow: "0 0 24px rgba(249,115,22,0.5)",
          scale: 1.02,
        } : {
          boxShadow: "0 0 0px rgba(249,115,22,0)",
          scale: 1,
        }}
        transition={{ duration: 0.4 }}
        className="bg-primary rounded-xl p-4 text-center mb-6"
      >
        <p className="font-extrabold text-white">Tổng đài TopID duy nhất</p>
        <p className="text-orange-100 text-xs mt-1">Hotline chung toàn trung tâm</p>
      </motion.div>

      {/* Incoming call */}
      <div className="bg-slate-800 rounded-xl p-4 border border-green-500/30">
        <div className="flex items-center justify-between mb-2">
          <div>
            <p className="text-sm font-bold">PH Nguyễn Văn A • 0912 xxx xxx</p>
            <p className="text-xs text-red-400 flex items-center gap-1">
              <motion.span
                className="w-2 h-2 bg-red-400 rounded-full inline-block"
                animate={{ scale: [1, 1.6, 1], opacity: [1, 0.4, 1] }}
                transition={{ duration: 1.2, repeat: Infinity }}
              />
              Đang ghi âm
            </p>
          </div>
          <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
            <Phone className="w-5 h-5 text-white" />
          </div>
        </div>
        <p className="text-xs text-slate-400">Hiển thị: <strong className="text-white">Trung tâm Anh ngữ ABC</strong></p>
      </div>

      <div className="grid grid-cols-3 gap-3 mt-4 text-center">
        {[["Nhiều số", "Đấu nối"], ["100%", "Ghi âm"], ["24/7", "Lưu trữ"]].map(([v, l], i) => (
          <div key={i}>
            <div className="text-lg font-extrabold text-primary">{v}</div>
            <div className="text-xs text-slate-500">{l}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Animated step flow ─────────────────────────────────────────────────── */
function AnimatedSteps({ steps }: { steps: { icon: React.ElementType; label: string; sub: string }[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const isDesktop = useIsDesktop();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="bg-slate-50 rounded-2xl p-6 md:p-8 mb-10"
    >
      <p className="text-center font-bold text-foreground mb-6 md:mb-8 text-base md:text-lg">
        Quy trình chỉ 5 bước đơn giản
      </p>

      {/* ── Mobile: vertical timeline ── */}
      <div className="flex flex-col gap-0 md:hidden">
        {steps.map((step, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -18 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: i * 0.15, duration: 0.4, ease: "easeOut" }}
            className="flex items-start gap-4 relative"
          >
            {/* Timeline connector */}
            <div className="flex flex-col items-center shrink-0">
              <motion.div
                className="w-11 h-11 bg-primary/10 rounded-full flex items-center justify-center relative shrink-0"
                animate={inView ? { backgroundColor: ["rgba(249,115,22,0.1)", "rgba(249,115,22,0.22)", "rgba(249,115,22,0.1)"] } : {}}
                transition={{ delay: i * 0.15 + 0.3, duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                <step.icon className="w-5 h-5 text-primary" />
                {inView && (
                  <motion.div
                    className="absolute inset-0 rounded-full border-2 border-primary/30"
                    initial={{ scale: 1, opacity: 0.7 }}
                    animate={{ scale: 1.65, opacity: 0 }}
                    transition={{ delay: i * 0.15 + 0.5, duration: 1.1, repeat: Infinity, ease: "easeOut" }}
                  />
                )}
              </motion.div>
              {i < steps.length - 1 && (
                <motion.div
                  className="w-0.5 bg-gradient-to-b from-primary/40 to-primary/10 mt-1"
                  initial={{ height: 0 }}
                  animate={inView ? { height: 32 } : {}}
                  transition={{ delay: i * 0.15 + 0.35, duration: 0.3 }}
                />
              )}
            </div>
            {/* Text */}
            <div className="pb-6">
              <span className="inline-block text-[10px] font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full mb-1 uppercase tracking-wide">
                Bước {i + 1}
              </span>
              <p className="font-bold text-sm text-foreground leading-tight">{step.label}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{step.sub}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* ── Desktop: horizontal flow ── */}
      <div className="hidden md:flex flex-wrap justify-center gap-0">
        {steps.map((step, i) => (
          <div key={i} className="flex items-center">
            <motion.div
              className="flex flex-col items-center text-center w-32"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: i * 0.18, duration: 0.4, type: "spring", stiffness: 260, damping: 20 }}
            >
              <motion.div
                className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-3 relative"
                animate={inView ? { backgroundColor: ["rgba(249,115,22,0.1)", "rgba(249,115,22,0.25)", "rgba(249,115,22,0.1)"] } : {}}
                transition={{ delay: i * 0.18 + 0.4, duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <step.icon className="w-6 h-6 text-primary" />
                {inView && (
                  <motion.div
                    className="absolute inset-0 rounded-full border-2 border-primary/30"
                    initial={{ scale: 1, opacity: 0.8 }}
                    animate={{ scale: 1.7, opacity: 0 }}
                    transition={{ delay: i * 0.18 + 0.5, duration: 1.2, repeat: Infinity, ease: "easeOut" }}
                  />
                )}
              </motion.div>
              <p className="font-bold text-sm text-foreground">{step.label}</p>
              <p className="text-xs text-muted-foreground mt-1">{step.sub}</p>
            </motion.div>

            {i < steps.length - 1 && (
              <motion.div
                initial={{ opacity: 0, scaleX: 0 }}
                animate={inView ? { opacity: 1, scaleX: 1 } : {}}
                transition={{ delay: i * 0.18 + 0.25, duration: 0.3 }}
                style={{ originX: 0 }}
                className="mx-1 mb-6 shrink-0"
              >
                <ArrowRight className="w-5 h-5 text-primary/50" />
              </motion.div>
            )}
          </div>
        ))}
      </div>
    </motion.div>
  );
}

const scrollToCTA = () =>
  document.getElementById("cta")?.scrollIntoView({ behavior: "smooth" });

const CTAButton = ({ label = "Dùng thử miễn phí" }: { label?: string }) => (
  <Button
    size="lg"
    onClick={scrollToCTA}
    className="h-12 px-8 rounded-full bg-accent hover:bg-accent/90 text-white font-bold transition-all duration-300 hover:-translate-y-1 shadow-lg shadow-orange-200"
  >
    {label}
    <ArrowRight className="w-4 h-4 ml-2" />
  </Button>
);

/* ─── 1. Chấm thi trắc nghiệm ─────────────────────────────────────────── */
function ExamSection() {
  const before = [
    "Soạn đề trên Word, căn chỉnh format mất 1–2 tiếng",
    "In 30–40 bộ đề, photocopy tốn giấy mực",
    "Phát đề, phát phiếu trả lời, hướng dẫn tô bút chì",
    "Thu bài, ngồi chấm tay từng bài — 40 bài × 30 câu = 1.200 ô",
    "Nhập điểm Excel, tính %, xếp hạng thủ công",
    "Gọi điện / nhắn tin từng phụ huynh thông báo kết quả",
  ];
  const after = [
    "Ra đề trực tiếp trên hệ thống: trắc nghiệm ABCD, đúng/sai, điền đáp án",
    "Giao bài 1 click — học sinh làm ngay trên điện thoại, không cần cài app",
    "Nộp bài xong, hệ thống tự chấm, tính điểm, xếp hạng cả lớp",
    "Kết quả tự động gửi Zalo cho từng phụ huynh ngay lập tức",
  ];
  const steps = [
    { icon: GraduationCap, label: "GV ra đề", sub: "Trắc nghiệm, Đ/S, Điền đáp án" },
    { icon: Zap, label: "Giao bài 1 click", sub: "Gửi link cho lớp" },
    { icon: Smartphone, label: "HS làm online", sub: "Điện thoại / Máy tính" },
    { icon: CheckCircle2, label: "Tự động chấm", sub: "Chấm ngay khi nộp" },
    { icon: MessageCircle, label: "Gửi KQ Zalo", sub: "PH nhận ngay lập tức" },
  ];

  return (
    <section className="pt-6 md:pt-12 pb-12 md:pb-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-3xl mx-auto mb-8 md:mb-16"
        >
          <span className="inline-block bg-orange-50 text-primary text-xs font-bold px-3 py-1 rounded-full mb-4 uppercase tracking-widest">
            Tính năng nổi bật
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">
            Chấm thi trắc nghiệm:{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-400">
              Từ 3 tiếng xuống còn 3 giây
            </span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Không cần in đề, không cần tô bút chì, không cần chấm tay. Học sinh làm bài online, hệ thống tự chấm, phụ huynh nhận kết quả qua Zalo ngay lập tức.
          </p>
        </motion.div>

        {/* Before / After */}
        <div className="grid grid-cols-2 gap-3 md:gap-6 mb-8 md:mb-14">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-red-50 border border-red-100 rounded-2xl p-4 md:p-8"
          >
            <div className="flex items-center gap-2 mb-3 md:mb-6">
              <div className="w-8 h-8 md:w-10 md:h-10 bg-red-100 rounded-full flex items-center justify-center shrink-0">
                <Clock className="w-4 h-4 md:w-5 md:h-5 text-red-500" />
              </div>
              <div>
                <p className="font-bold text-red-600 text-sm md:text-lg">Trước đây...</p>
                <p className="text-xs text-red-400 hidden md:block">Tổng thời gian: 3–5 tiếng/lần thi. Sai sót: thường xuyên.</p>
              </div>
            </div>
            <ul className="space-y-2">
              {before.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-xs md:text-sm text-red-700">
                  <X className="w-3 h-3 md:w-4 md:h-4 text-red-400 shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-green-50 border border-green-100 rounded-2xl p-4 md:p-8"
          >
            <div className="flex items-center gap-2 mb-3 md:mb-6">
              <div className="w-8 h-8 md:w-10 md:h-10 bg-green-100 rounded-full flex items-center justify-center shrink-0">
                <Zap className="w-4 h-4 md:w-5 md:h-5 text-green-600" />
              </div>
              <div>
                <p className="font-bold text-green-700 text-sm md:text-lg">Bây giờ chỉ cần...</p>
                <p className="text-xs text-green-500 hidden md:block">Tổng thời gian: dưới 5 phút. Sai sót: 0%.</p>
              </div>
            </div>
            <ul className="space-y-2">
              {after.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-xs md:text-sm text-green-800">
                  <CheckCircle2 className="w-3 h-3 md:w-4 md:h-4 text-green-500 shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* 5-step flow — animated */}
        <AnimatedSteps steps={steps} />

        <div className="text-center">
          <CTAButton label="Xem demo chấm thi tự động" />
        </div>
      </div>
    </section>
  );
}

/* ─── 2. AI Chatbot 24/7 ────────────────────────────────────────────────── */
function AIChatbotSection() {
  const features = [
    "Tự động trả lời phụ huynh qua Zalo & Website 24/7 — không bỏ sót tin nhắn ngoài giờ",
    "Đào tạo AI theo kịch bản riêng: giới thiệu khóa học, báo giá, lịch học, ưu đãi",
    "Tư vấn chuyên nghiệp như nhân viên thật — hiểu ngữ cảnh, trả lời tự nhiên",
    "Chuyển tiếp sang nhân viên khi phụ huynh cần hỗ trợ chuyên sâu",
    "Ghi nhận lead tự động từ mọi cuộc hội thoại vào CRM",
    "Giảm 80% khối lượng CSKH lặp lại, tiết kiệm nhân sự",
  ];

  const messages = [
    { from: "parent", text: "Cho mình hỏi lớp tiếng Anh cho bé 6 tuổi học phí bao nhiêu ạ?", time: "21:47" },
    {
      from: "ai", time: "21:47",
      text: "Dạ chào anh/chị! Trung tâm có lớp Starters dành cho bé 6 tuổi ạ:\n• Học phí: 1.800.000đ/tháng\n• Lịch học: T3-T5-T7, 17h30-19h\n• Lớp chỉ 12 bé, GV nước ngoài\n\nAnh/chị muốn đăng ký học thử miễn phí không ạ? 😊"
    },
    { from: "parent", text: "Cho bé học thử thứ 7 này được không?", time: "21:48" },
    {
      from: "ai", time: "21:48",
      text: "Dạ được ạ! Em đã đặt lịch học thử cho bé:\n📅 Thứ 7, 15/03 lúc 9h00\n📍 Cơ sở 1 - 123 Nguyễn Huệ\n\nAnh/chị cho em xin tên và SĐT để xác nhận ạ!"
    },
  ];

  return (
    <section className="py-12 md:py-24 bg-gradient-to-br from-slate-900 to-gray-950 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            <span className="inline-block bg-white/10 border border-white/20 text-orange-200 text-xs font-bold px-3 py-1 rounded-full mb-5 uppercase tracking-widest">
              AI-Powered
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold mb-4 leading-tight">
              AI Chatbot —{" "}
              <span className="text-orange-300">Trợ lý tư vấn 24/7</span>
            </h2>
            <p className="text-slate-300 text-sm md:text-lg mb-4 md:mb-8">
              Trung tâm tự <strong className="text-white">đào tạo AI theo kịch bản riêng</strong> để chatbot tư vấn chuyên nghiệp như nhân viên thật. Phụ huynh nhắn tin lúc <strong className="text-white">nửa đêm</strong> vẫn được trả lời ngay.
            </p>
            <ul className="space-y-2 md:space-y-3 mb-5 md:mb-10">
              {features.map((f, i) => (
                <li key={i} className="flex items-start gap-2 text-xs md:text-sm text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-orange-300 shrink-0 mt-0.5" />
                  {f}
                </li>
              ))}
            </ul>
            <div className="flex gap-6 mb-10">
              {[["24/7", "Hoạt động"], ["-80%", "Giảm CSKH"], ["2s", "Phản hồi"]].map(([val, lbl], i) => (
                <div key={i} className="text-center">
                  <div className="text-2xl font-extrabold text-white">{val}</div>
                  <div className="text-xs text-slate-400">{lbl}</div>
                </div>
              ))}
            </div>
            <CTAButton label="Trải nghiệm AI Chatbot" />
          </motion.div>

          {/* Chat mockup — animated */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="bg-white rounded-2xl overflow-hidden shadow-2xl shadow-slate-900/30"
          >
            <div className="bg-green-500 px-4 py-3 flex items-center gap-3">
              <div className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center">
                <Brain className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-white font-bold text-sm">Trợ lý Trung tâm ABC</p>
                <div className="flex items-center gap-1.5">
                  <motion.span
                    className="w-2 h-2 bg-green-300 rounded-full inline-block"
                    animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                  <p className="text-green-100 text-xs">AI đang hoạt động • Trả lời trong 2s</p>
                </div>
              </div>
            </div>
            <LiveChat messages={messages} />
            <div className="bg-white px-4 py-3 flex items-center gap-3 border-t">
              <div className="flex-1 bg-slate-100 rounded-full px-4 py-2 text-sm text-slate-400">Nhập tin nhắn...</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ─── 3. Tổng đài CRM ───────────────────────────────────────────────────── */
function CallCenterSection() {
  const features = [
    "Đấu nối số di động, máy bàn, 1900, 1800 về 1 tổng đài duy nhất",
    "Toàn bộ nhân viên gọi ra / nhận vào qua 1 số hotline chung",
    "Ghi âm cuộc gọi tự động 100%, lưu trữ & nghe lại dễ dàng",
    "Đánh giá chất lượng tư vấn theo từng cuộc gọi",
    "Brandname trung tâm hiển thị khi gọi đến phụ huynh — chuyên nghiệp ngay từ giây đầu",
  ];

  const sources = [
    { label: "Số di động", sub: "09xx, 03xx..." },
    { label: "Máy bàn", sub: "028, 024..." },
    { label: "1900", sub: "1900 xxxx" },
    { label: "1800", sub: "1800 xxxx" },
  ];

  return (
    <section className="py-12 md:py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            <span className="inline-block bg-orange-50 text-primary text-xs font-bold px-3 py-1 rounded-full mb-5 uppercase tracking-widest">
              Tính năng mới
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4 leading-tight">
              Tổng đài CRM{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-400">
                chuyên nghiệp
              </span>
            </h2>
            <p className="text-muted-foreground text-sm md:text-lg mb-4 md:mb-8">
              Đấu nối nhiều số về <strong>1 tổng đài duy nhất</strong>. Ghi âm tự động, hiển thị <strong>brandname trung tâm</strong> — chuyên nghiệp ngay từ giây đầu tiên.
            </p>
            <ul className="space-y-2 md:space-y-4 mb-5 md:mb-10">
              {features.map((f, i) => (
                <li key={i} className="flex items-start gap-2 text-xs md:text-sm text-slate-700">
                  <CheckCircle2 className="w-3.5 h-3.5 md:w-4 md:h-4 text-primary shrink-0 mt-0.5" />
                  {f}
                </li>
              ))}
            </ul>
            <CTAButton label="Trải nghiệm tổng đài CRM" />
          </motion.div>

          {/* Mockup — animated */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            <CallCenterMockup sources={sources} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ─── 4. App Mobile ─────────────────────────────────────────────────────── */
function MobileAppSection() {
  const features = [
    "Chat Zalo với phụ huynh ngay trong app, không cần mở máy tính",
    "Điểm danh học sinh nhanh bằng 1 chạm, cập nhật realtime",
    "Thu tiền học phí, xuất biên lai ngay tại lớp",
    "Nhận thông báo tức thì: học sinh nghỉ, tin nhắn mới, nhắc lịch",
    "Quản lý xem báo cáo, duyệt yêu cầu mọi lúc mọi nơi",
    "Có trên Android & iOS — tải miễn phí",
  ];

  const notifications = [
    { icon: MessageCircle, text: "PH Trần Thị B gửi tin nhắn Zalo mới", time: "Vừa xong", color: "bg-green-100 text-green-600" },
    { icon: CheckCircle2, text: "Đã điểm danh 24/25 học viên lớp A1", time: "5 phút trước", color: "bg-blue-100 text-blue-600" },
    { icon: TrendingUp, text: "+2.400.000đ thu học phí hôm nay", time: "10 phút trước", color: "bg-orange-100 text-orange-600" },
  ];

  return (
    <section className="py-12 md:py-24 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            <span className="inline-block bg-orange-50 text-primary text-xs font-bold px-3 py-1 rounded-full mb-5 uppercase tracking-widest">
              Mobile App
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4 leading-tight">
              App TopID trên{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-400">
                Android & iOS
              </span>
            </h2>
            <p className="text-muted-foreground text-sm md:text-lg mb-4 md:mb-8">
              App quản lý trung tâm dành riêng cho nhân viên và quản lý. Mọi tác vụ quan trọng thực hiện ngay trên điện thoại — từ <strong>chat Zalo</strong> với phụ huynh, <strong>điểm danh</strong> đến <strong>thu tiền học phí</strong>.
            </p>
            <ul className="space-y-2 md:space-y-4 mb-5 md:mb-10">
              {features.map((f, i) => (
                <li key={i} className="flex items-start gap-2 text-xs md:text-sm text-slate-700">
                  <CheckCircle2 className="w-3.5 h-3.5 md:w-4 md:h-4 text-primary shrink-0 mt-0.5" />
                  {f}
                </li>
              ))}
            </ul>
            <CTAButton label="Tải app miễn phí" />
          </motion.div>

          {/* Phone mockup — CSS frame + app screen */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="flex justify-center"
          >
            <div className="relative flex items-center justify-center py-4">
              {/* Glow beneath */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-44 h-8 bg-primary/20 blur-2xl rounded-full" />

              {/* Badge top-left */}
              <motion.div
                className="absolute -left-10 top-16 z-20 bg-white rounded-2xl shadow-xl px-3.5 py-2 flex items-center gap-2 border border-slate-100 text-sm font-semibold text-slate-700 whitespace-nowrap"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <span className="w-2.5 h-2.5 rounded-full bg-green-400 shrink-0" />
                10.368 Leads
              </motion.div>

              {/* Badge bottom-right */}
              <motion.div
                className="absolute -right-8 bottom-20 z-20 bg-white rounded-2xl shadow-xl px-3.5 py-2 flex items-center gap-2 border border-slate-100 text-sm font-semibold text-slate-700 whitespace-nowrap"
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
              >
                <span className="w-2.5 h-2.5 rounded-full bg-primary shrink-0" />
                Gọi ngay từ app
              </motion.div>

              {/* Phone frame */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="relative z-10 w-[230px] bg-slate-950 rounded-[2.8rem] p-[3px] shadow-[0_32px_64px_-12px_rgba(0,0,0,0.5),0_0_0_1px_rgba(255,255,255,0.07)]"
              >
                {/* Side buttons */}
                <div className="absolute -left-[3px] top-20 w-[3px] h-8 bg-slate-700 rounded-l-sm" />
                <div className="absolute -left-[3px] top-32 w-[3px] h-8 bg-slate-700 rounded-l-sm" />
                <div className="absolute -right-[3px] top-24 w-[3px] h-12 bg-slate-700 rounded-r-sm" />

                {/* Screen */}
                <div className="bg-white rounded-[2.6rem] overflow-hidden">
                  {/* Status bar */}
                  <div className="bg-slate-950 flex items-center justify-center pt-2 pb-1">
                    <div className="w-16 h-4 bg-slate-950 rounded-full flex items-center justify-center gap-1">
                      <div className="w-1 h-1 rounded-full bg-slate-700" />
                      <div className="w-2.5 h-2.5 rounded-full bg-slate-700" />
                    </div>
                  </div>
                  {/* App screenshot */}
                  <img
                    src={`${import.meta.env.BASE_URL}images/app-screen-crm.png`}
                    alt="TopID App màn hình"
                    className="w-full object-cover"
                  />
                  {/* Home indicator */}
                  <div className="bg-white flex justify-center py-1.5">
                    <div className="w-16 h-1 bg-slate-300 rounded-full" />
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ─── 5. Tính lương Giáo viên & Nhân viên ──────────────────────────────── */
function SalaryMockup() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: false, margin: "-80px" });
  const [approvedIdx, setApprovedIdx] = useState(-1);

  const teachers = [
    { name: "Nguyễn Thị Lan", role: "GV Tiếng Anh", sessions: 22, rate: 150000, bonus: 200000 },
    { name: "Trần Minh Tuấn", role: "GV Toán tư duy", sessions: 18, rate: 180000, bonus: 0 },
    { name: "Lê Thu Hà", role: "Trợ giảng", sessions: 15, rate: 100000, bonus: 100000 },
  ];

  useEffect(() => {
    if (!inView) { setApprovedIdx(-1); return; }
    let cancelled = false;
    const run = async () => {
      for (let i = 0; i < teachers.length; i++) {
        if (cancelled) return;
        await new Promise(r => setTimeout(r, 900 + i * 600));
        if (cancelled) return;
        setApprovedIdx(i);
      }
    };
    run();
    return () => { cancelled = true; };
  }, [inView]);

  return (
    <div ref={ref} className="bg-white rounded-2xl shadow-2xl shadow-green-900/10 border border-green-100 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-500 px-5 py-4 flex items-center justify-between">
        <div>
          <p className="text-white/80 text-xs font-medium">Kỳ lương tháng 3/2026</p>
          <p className="text-white font-bold text-base">Bảng lương giáo viên</p>
        </div>
        <div className="flex items-center gap-1.5 bg-white/20 rounded-full px-3 py-1">
          <span className="w-2 h-2 rounded-full bg-yellow-300 animate-pulse" />
          <span className="text-white text-xs font-semibold">Chờ duyệt</span>
        </div>
      </div>

      {/* Rows */}
      <div className="divide-y divide-slate-100">
        {teachers.map((t, i) => {
          const total = t.sessions * t.rate + t.bonus;
          const approved = approvedIdx >= i;
          return (
            <motion.div
              key={i}
              className="px-5 py-3.5 flex items-center gap-3"
              initial={{ opacity: 0, x: 20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: i * 0.18, duration: 0.4 }}
            >
              <div className="w-9 h-9 rounded-full bg-green-100 flex items-center justify-center shrink-0 text-green-700 font-bold text-sm">
                {t.name.split(" ").pop()![0]}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm text-slate-800 truncate">{t.name}</p>
                <p className="text-xs text-slate-400">{t.role} · {t.sessions} buổi</p>
              </div>
              <div className="text-right shrink-0">
                <p className="font-bold text-sm text-slate-800">{(total / 1000000).toFixed(1)}tr</p>
                <AnimatePresence>
                  {approved ? (
                    <motion.span
                      key="approved"
                      initial={{ opacity: 0, scale: 0.7 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="inline-flex items-center gap-1 text-[10px] font-bold text-green-600 bg-green-50 px-1.5 py-0.5 rounded-full"
                    >
                      <CheckCircle2 className="w-2.5 h-2.5" /> Đã duyệt
                    </motion.span>
                  ) : (
                    <span className="text-[10px] text-orange-500 font-medium">Chờ duyệt</span>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Footer: QR + total */}
      <div className="px-5 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-3">
        <div>
          <p className="text-xs text-slate-400">Tổng chi lương</p>
          <p className="text-lg font-extrabold text-green-600">14.6 triệu đồng</p>
        </div>
        <motion.div
          className="flex items-center gap-2 bg-green-600 text-white text-xs font-bold px-4 py-2 rounded-xl cursor-pointer"
          animate={{ scale: [1, 1.04, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <QrCode className="w-4 h-4" />
          QR Chuyển khoản
        </motion.div>
      </div>
    </div>
  );
}

function SalarySection() {
  const features = [
    "Tự động tính từ dữ liệu điểm danh — không nhập tay, không đếm thiếu buổi",
    "Đa phương thức: lương/buổi, % doanh thu lớp, hoa hồng sales",
    "Phát hiện tự động các buổi thiếu điểm danh trước khi chốt lương",
    "GV tự duyệt phiếu lương qua Zalo — không cần tài khoản, không cài app",
    "QR VietQR tích hợp sẵn — mở ngân hàng quét là xong",
    "Workflow Nháp → Tính → Duyệt → Chốt — toàn vẹn, không ai sửa sau khi chốt",
  ];

  return (
    <section className="pt-12 md:pt-24 pb-8 md:pb-12 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-16 items-center">

          {/* Left: content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            <span className="inline-block bg-green-50 text-green-700 text-xs font-bold px-3 py-1 rounded-full mb-5 uppercase tracking-widest border border-green-100">
              Tính lương thông minh
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4 leading-tight">
              Tính lương GV & nhân viên{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-500">
                tự động hoàn toàn
              </span>
            </h2>
            <p className="text-muted-foreground text-sm md:text-lg mb-4 md:mb-8">
              Hệ thống đọc trực tiếp từ bảng điểm danh, tính lương chính xác cho từng giáo viên và nhân viên sales — gửi phiếu lương qua <strong>Zalo</strong>, thanh toán bằng <strong>QR VietQR</strong>, chốt lương minh bạch không tranh cãi.
            </p>
            <ul className="space-y-2 md:space-y-3 mb-5 md:mb-10">
              {features.map((f, i) => (
                <li key={i} className="flex items-start gap-2 text-xs md:text-sm text-slate-700">
                  <CheckCircle2 className="w-3.5 h-3.5 md:w-4 md:h-4 text-green-500 shrink-0 mt-0.5" />
                  {f}
                </li>
              ))}
            </ul>

            {/* Highlight stats */}
            <div className="flex flex-wrap gap-3 mb-8">
              {[
                { icon: Calculator, label: "Tự động 100%", sub: "từ điểm danh" },
                { icon: UserCheck, label: "GV tự duyệt", sub: "qua Zalo" },
                { icon: QrCode, label: "QR VietQR", sub: "chuyển khoản" },
              ].map(({ icon: Icon, label, sub }, i) => (
                <div key={i} className="flex items-center gap-2.5 bg-green-50 border border-green-100 rounded-xl px-3.5 py-2.5">
                  <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-green-600" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-800">{label}</p>
                    <p className="text-[10px] text-slate-500">{sub}</p>
                  </div>
                </div>
              ))}
            </div>

            <CTAButton label="Xem demo tính lương tự động" />
          </motion.div>

          {/* Right: animated payroll mockup */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            <SalaryMockup />
          </motion.div>

        </div>
      </div>
    </section>
  );
}

/* ─── Export ─────────────────────────────────────────────────────────────── */
export default function FeatureHighlights() {
  return (
    <>
      <ExamSection />
      <AIChatbotSection />
      <SalarySection />
      <CallCenterSection />
      <MobileAppSection />
    </>
  );
}
