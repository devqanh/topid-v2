import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  GraduationCap, Clock, CheckCircle2, ArrowRight,
  Brain, MessageCircle, Phone, Smartphone,
  X, Zap, TrendingUp, Star
} from "lucide-react";
import { useIsDesktop } from "@/hooks/useIsDesktop";

/* ─── Animated step flow ─────────────────────────────────────────────────── */
function AnimatedSteps({ steps }: { steps: { icon: React.ElementType; label: string; sub: string }[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const isDesktop = useIsDesktop();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="bg-slate-50 rounded-2xl p-8 mb-10"
    >
      <p className="text-center font-bold text-foreground mb-8 text-lg">Quy trình chỉ 5 bước đơn giản</p>
      <div className="flex flex-wrap justify-center gap-0">
        {steps.map((step, i) => (
          <div key={i} className="flex items-center">
            <motion.div
              className="flex flex-col items-center text-center w-32"
              initial={isDesktop ? { opacity: 0, scale: 0.6 } : {}}
              animate={inView && isDesktop ? { opacity: 1, scale: 1 } : isDesktop ? {} : { opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.18, duration: 0.4, type: "spring", stiffness: 260, damping: 20 }}
            >
              <motion.div
                className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-3 relative"
                animate={inView && isDesktop ? { backgroundColor: ["rgba(249,115,22,0.1)", "rgba(249,115,22,0.25)", "rgba(249,115,22,0.1)"] } : {}}
                transition={{ delay: i * 0.18 + 0.4, duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <step.icon className="w-6 h-6 text-primary" />
                {/* Ripple ring — desktop only */}
                {isDesktop && inView && (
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
                initial={isDesktop ? { opacity: 0, scaleX: 0 } : {}}
                animate={inView && isDesktop ? { opacity: 1, scaleX: 1 } : isDesktop ? {} : { opacity: 1 }}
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

const CTAButton = ({ label = "Dùng thử miễn phí" }: { label?: string }) => (
  <Button
    size="lg"
    onClick={() => window.open("https://topid.vn/#cta", "_blank")}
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
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-3xl mx-auto mb-16"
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
        <div className="grid md:grid-cols-2 gap-6 mb-14">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-red-50 border border-red-100 rounded-2xl p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                <Clock className="w-5 h-5 text-red-500" />
              </div>
              <div>
                <p className="font-bold text-red-600 text-lg">Trước đây...</p>
                <p className="text-xs text-red-400">Tổng thời gian: 3–5 tiếng/lần thi. Sai sót: thường xuyên.</p>
              </div>
            </div>
            <ul className="space-y-3">
              {before.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-red-700">
                  <X className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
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
            className="bg-green-50 border border-green-100 rounded-2xl p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <Zap className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="font-bold text-green-700 text-lg">Bây giờ chỉ cần...</p>
                <p className="text-xs text-green-500">Tổng thời gian: dưới 5 phút. Sai sót: 0%.</p>
              </div>
            </div>
            <ul className="space-y-3">
              {after.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-green-800">
                  <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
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
    <section className="py-24 bg-gradient-to-br from-slate-900 to-gray-950 text-white overflow-hidden">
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
            <p className="text-slate-300 text-lg mb-8">
              Trung tâm tự <strong className="text-white">đào tạo AI theo kịch bản riêng</strong> để chatbot tư vấn chuyên nghiệp như nhân viên thật. Phụ huynh nhắn tin lúc <strong className="text-white">nửa đêm</strong> vẫn được trả lời ngay.
            </p>
            <ul className="space-y-3 mb-10">
              {features.map((f, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-slate-300">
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

          {/* Chat mockup */}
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
                <p className="text-green-100 text-xs">AI đang hoạt động • Trả lời trong 2s</p>
              </div>
            </div>
            <div className="bg-[#ece5dd] p-4 space-y-3 min-h-[280px]">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.from === "parent" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[80%] rounded-xl px-4 py-2.5 text-sm shadow-sm whitespace-pre-line ${
                    msg.from === "parent"
                      ? "bg-[#dcf8c6] text-slate-800 rounded-br-sm"
                      : "bg-white text-slate-800 rounded-bl-sm"
                  }`}>
                    {msg.text}
                    <p className={`text-[10px] mt-1 ${msg.from === "parent" ? "text-right text-slate-400" : "text-slate-400"}`}>{msg.time}</p>
                  </div>
                </div>
              ))}
              <div className="flex justify-start">
                <div className="bg-white rounded-xl px-4 py-2.5 text-xs text-slate-400 italic">AI đang soạn tin...</div>
              </div>
            </div>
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
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Mockup */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="relative"
          >
            <div className="bg-slate-900 rounded-2xl p-8 text-white shadow-2xl shadow-slate-300">
              <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-6">Đấu nối nhiều số về 1 tổng đài</p>
              <div className="grid grid-cols-2 gap-3 mb-6">
                {sources.map((s, i) => (
                  <div key={i} className="bg-slate-800 rounded-xl p-3 border border-slate-700">
                    <p className="font-bold text-white text-sm">{s.label}</p>
                    <p className="text-slate-400 text-xs">{s.sub}</p>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-3 mb-6">
                <div className="flex-1 h-0.5 bg-gradient-to-r from-primary/0 via-primary to-primary/0" />
                <ArrowRight className="w-4 h-4 text-primary" />
              </div>
              <div className="bg-primary rounded-xl p-4 text-center mb-6">
                <p className="font-extrabold text-white">Tổng đài TopID duy nhất</p>
                <p className="text-orange-100 text-xs mt-1">Hotline chung toàn trung tâm</p>
              </div>
              {/* Incoming call */}
              <div className="bg-slate-800 rounded-xl p-4 border border-green-500/30">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="text-sm font-bold">PH Nguyễn Văn A • 0912 xxx xxx</p>
                    <p className="text-xs text-red-400 flex items-center gap-1">
                      <span className="w-2 h-2 bg-red-400 rounded-full animate-pulse inline-block" />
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
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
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
            <p className="text-muted-foreground text-lg mb-8">
              Đấu nối nhiều số về <strong>1 tổng đài duy nhất</strong>. Ghi âm tự động, hiển thị <strong>brandname trung tâm</strong> — chuyên nghiệp ngay từ giây đầu tiên.
            </p>
            <ul className="space-y-4 mb-10">
              {features.map((f, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  {f}
                </li>
              ))}
            </ul>
            <CTAButton label="Trải nghiệm tổng đài CRM" />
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
    <section className="py-24 bg-slate-50 overflow-hidden">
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
            <p className="text-muted-foreground text-lg mb-8">
              Ứng dụng di động dành riêng cho nhân viên và quản lý. Mọi tác vụ quan trọng thực hiện ngay trên điện thoại — từ <strong>chat Zalo</strong> với phụ huynh, <strong>điểm danh</strong> đến <strong>thu tiền học phí</strong>.
            </p>
            <ul className="space-y-4 mb-10">
              {features.map((f, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  {f}
                </li>
              ))}
            </ul>
            <CTAButton label="Tải app miễn phí" />
          </motion.div>

          {/* Phone mockup */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="flex justify-center"
          >
            <div className="w-72 bg-slate-900 rounded-[2.5rem] p-2.5 shadow-2xl shadow-slate-400/30">
              <div className="bg-white rounded-[2rem] overflow-hidden">
                {/* Status bar */}
                <div className="bg-primary px-5 pt-4 pb-3">
                  <p className="text-xs text-orange-100">9:41</p>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                      <Star className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p className="text-white font-bold text-sm">TopID</p>
                      <p className="text-orange-100 text-xs">Trung tâm Anh ngữ ABC</p>
                    </div>
                  </div>
                </div>
                {/* Quick actions */}
                <div className="grid grid-cols-3 gap-px bg-slate-100 border-b border-slate-100">
                  {[
                    { icon: MessageCircle, label: "Zalo Chat", color: "bg-green-50 text-green-600" },
                    { icon: CheckCircle2, label: "Điểm danh", color: "bg-blue-50 text-blue-600" },
                    { icon: TrendingUp, label: "Thu phí", color: "bg-orange-50 text-orange-600" },
                  ].map((action, i) => (
                    <div key={i} className={`flex flex-col items-center justify-center py-4 ${action.color}`}>
                      <action.icon className="w-5 h-5 mb-1" />
                      <span className="text-xs font-medium">{action.label}</span>
                    </div>
                  ))}
                </div>
                {/* Notifications */}
                <div className="p-3 space-y-2">
                  <p className="text-xs font-bold text-slate-500 px-1">Thông báo mới</p>
                  {notifications.map((n, i) => (
                    <div key={i} className="flex items-start gap-3 bg-slate-50 rounded-xl p-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${n.color}`}>
                        <n.icon className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs text-slate-700 font-medium leading-tight">{n.text}</p>
                        <p className="text-xs text-slate-400 mt-0.5">{n.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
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
      <CallCenterSection />
      <MobileAppSection />
    </>
  );
}
