import { useRef, useEffect, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  Send, Video, ClipboardCheck, Bell, BarChart2,
  CheckCircle2, Users, FileText, ArrowRight,
  Clock, Image as ImageIcon, Music, Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: Send,
    color: "bg-blue-50 text-blue-600",
    activeColor: "bg-blue-600 text-white",
    borderColor: "border-blue-200",
    title: "Giao bài tập dễ dàng",
    desc: "Gửi bài tập đến cả nhóm Zalo chỉ với vài thao tác đơn giản",
  },
  {
    icon: Video,
    color: "bg-green-50 text-green-600",
    activeColor: "bg-green-600 text-white",
    borderColor: "border-green-200",
    title: "Tự động thu thập",
    desc: "Video, hình ảnh, file âm thanh từ học sinh trong nhóm",
  },
  {
    icon: ClipboardCheck,
    color: "bg-purple-50 text-purple-600",
    activeColor: "bg-purple-600 text-white",
    borderColor: "border-purple-200",
    title: "Chấm điểm tập trung",
    desc: "Xem và chấm điểm tất cả bài tập trên một giao diện",
  },
  {
    icon: Bell,
    color: "bg-orange-50 text-orange-600",
    activeColor: "bg-orange-600 text-white",
    borderColor: "border-orange-200",
    title: "Nhắc nhở tự động",
    desc: "Nhắc học sinh chưa làm bài trong nhóm Zalo",
  },
  {
    icon: BarChart2,
    color: "bg-red-50 text-red-600",
    activeColor: "bg-red-600 text-white",
    borderColor: "border-red-200",
    title: "Thống kê & Báo cáo",
    desc: "Theo dõi tiến độ và kết quả học tập của cả nhóm",
  },
];

const steps = [
  {
    icon: Users,
    label: "Chọn nhóm Zalo",
    sub: "Chọn nhóm lớp cần giao bài",
  },
  {
    icon: FileText,
    label: "Tạo & Giao bài",
    sub: "Tải lên nội dung, đặt hạn nộp và gửi",
  },
  {
    icon: Send,
    label: "Học sinh nộp bài",
    sub: "Học sinh gửi bài trực tiếp trong nhóm Zalo",
  },
  {
    icon: ClipboardCheck,
    label: "Chấm điểm & Theo dõi",
    sub: "Giáo viên chấm điểm, theo dõi và thống kê",
  },
];

const students = [
  { name: "Nguyễn Minh Anh", score: 8.5, submitted: true, type: "video" },
  { name: "Trần Gia Bảo", score: 9.0, submitted: true, type: "image" },
  { name: "Lê Khánh Vy", score: 7.5, submitted: true, type: "audio" },
  { name: "Phạm Hoàng Nam", score: null, submitted: false, type: null },
  { name: "Đỗ Thu Trang", score: null, submitted: false, type: null },
];

function ZaloMockup() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: false, margin: "-80px" });
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!inView) { setStep(0); return; }
    let cancelled = false;
    async function run() {
      setStep(0);
      const delays = [1200, 1400, 1600, 1200, 1000];
      for (let i = 1; i <= delays.length; i++) {
        await new Promise(r => setTimeout(r, delays[i - 1]));
        if (cancelled) return;
        setStep(i);
      }
    }
    run();
    return () => { cancelled = true; };
  }, [inView]);

  return (
    <div ref={ref} className="bg-[#f0f2f5] rounded-2xl overflow-hidden shadow-xl border border-slate-200">
      {/* Header */}
      <div className="bg-[#0068ff] px-4 py-3 flex items-center gap-3">
        <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
          <Users className="w-4 h-4 text-white" />
        </div>
        <div>
          <p className="text-white font-bold text-sm">Lớp Anh Văn Trung Cấp 1</p>
          <p className="text-blue-200 text-[10px]">45 thành viên</p>
        </div>
      </div>

      {/* Chat area */}
      <div className="p-3 space-y-3 min-h-[240px] bg-[#e8eaed]">
        {/* System message - assignment */}
        <AnimatePresence>
          {step >= 1 && (
            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="bg-white rounded-xl p-3 shadow-sm border border-blue-100 max-w-[85%] mx-auto text-center"
            >
              <div className="flex items-center justify-center gap-2 mb-1">
                <div className="w-6 h-6 bg-[#0068ff] rounded-full flex items-center justify-center shrink-0">
                  <span className="text-white text-[9px] font-bold">TOP</span>
                </div>
                <p className="font-bold text-[11px] text-slate-700">TOP Center</p>
                <span className="text-[9px] bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded font-medium">Quản trị viên</span>
              </div>
              <p className="text-[11px] font-bold text-slate-800">📚 Bài tập 02: Unit 5 – Grammar</p>
              <p className="text-[10px] text-slate-500">⏰ Hạn nộp: 28/04/2026 23:59</p>
              <p className="text-[10px] text-slate-600 mt-1">Làm bài tập ngữ pháp trong file đính kèm và gửi lại dưới dạng ảnh/video.</p>
              <div className="mt-2 bg-slate-50 rounded-lg px-3 py-1.5 flex items-center gap-2">
                <FileText className="w-3.5 h-3.5 text-slate-500" />
                <span className="text-[10px] text-slate-600">Unit5_Grammar.pdf</span>
                <span className="text-[9px] text-slate-400 ml-auto">1.2 MB</span>
              </div>
              <button className="mt-2 w-full bg-[#0068ff] text-white text-[10px] font-bold py-1.5 rounded-lg">
                Xem chi tiết
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Student submissions */}
        {step >= 2 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35 }}
            className="flex justify-end"
          >
            <div className="bg-[#d9fdd3] rounded-xl px-3 py-2 shadow-sm max-w-[75%] rounded-br-sm">
              <p className="text-[10px] font-bold text-slate-700">Nguyễn Minh Anh</p>
              <div className="mt-1 bg-black/10 rounded-lg w-28 h-16 flex items-center justify-center">
                <Video className="w-5 h-5 text-slate-600" />
              </div>
              <p className="text-[9px] text-slate-400 text-right mt-1">02:35 ✓✓</p>
            </div>
          </motion.div>
        )}

        {step >= 3 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35 }}
            className="flex justify-end"
          >
            <div className="bg-[#d9fdd3] rounded-xl px-3 py-2 shadow-sm max-w-[75%] rounded-br-sm">
              <p className="text-[10px] font-bold text-slate-700">Trần Gia Bảo</p>
              <div className="mt-1 bg-black/10 rounded-lg w-28 h-14 flex items-center justify-center">
                <ImageIcon className="w-5 h-5 text-slate-600" />
              </div>
              <p className="text-[9px] text-slate-400 text-right mt-1">02:41 ✓✓</p>
            </div>
          </motion.div>
        )}

        {/* Reminder */}
        {step >= 4 && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="bg-white rounded-xl p-3 shadow-sm border border-orange-100 max-w-[85%] mx-auto text-center"
          >
            <div className="flex items-center justify-center gap-2 mb-1">
              <div className="w-5 h-5 bg-orange-100 rounded-full flex items-center justify-center">
                <Bell className="w-3 h-3 text-orange-600" />
              </div>
              <p className="font-bold text-[11px] text-slate-700">Hệ thống TopID</p>
            </div>
            <p className="text-[10px] text-slate-600">Bạn có <span className="font-bold text-orange-600">5 học sinh</span> chưa nộp bài</p>
            <button className="mt-1.5 text-[10px] text-[#0068ff] font-bold">Xem danh sách</button>
          </motion.div>
        )}
      </div>

      {/* Input bar */}
      <div className="bg-white px-3 py-2 flex items-center gap-2 border-t border-slate-200">
        <div className="flex-1 bg-slate-100 rounded-full px-3 py-1.5 text-[10px] text-slate-400">
          Tin nhắn
        </div>
        <div className="flex gap-2 text-slate-400">
          <Music className="w-4 h-4" />
          <ImageIcon className="w-4 h-4" />
        </div>
      </div>
    </div>
  );
}

function StatsPanel() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: false, margin: "-60px" });
  const [visible, setVisible] = useState(0);

  useEffect(() => {
    if (!inView) { setVisible(0); return; }
    let cancelled = false;
    async function run() {
      for (let i = 1; i <= students.length; i++) {
        await new Promise(r => setTimeout(r, 250 * i));
        if (cancelled) return;
        setVisible(i);
      }
    }
    run();
    return () => { cancelled = true; };
  }, [inView]);

  return (
    <div ref={ref} className="space-y-3">
      {/* Collection summary */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
        <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Thu thập bài tập tự động</p>
        <p className="text-sm font-bold text-slate-800 mb-1">Bài tập 02 — Hạn nộp: 28/04/2026 23:59</p>
        <div className="grid grid-cols-3 gap-2 mt-3">
          {[["36", "Đã nộp", "text-green-600 bg-green-50"], ["9", "Chưa nộp", "text-red-500 bg-red-50"], ["45", "Tổng số", "text-blue-600 bg-blue-50"]].map(([v, l, cls], i) => (
            <div key={i} className={`rounded-xl p-2 text-center ${cls.split(" ")[1]}`}>
              <p className={`text-xl font-extrabold ${cls.split(" ")[0]}`}>{v}</p>
              <p className="text-[10px] text-slate-500">{l}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Grading table */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
        <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Chấm điểm tập trung</p>
        <div className="grid grid-cols-4 gap-1 text-[10px] font-bold text-slate-400 uppercase tracking-wide pb-2 border-b border-slate-100">
          <span className="col-span-2">Học sinh</span>
          <span className="text-center">Điểm</span>
          <span className="text-center">Trạng thái</span>
        </div>
        <div className="space-y-2 mt-2">
          {students.map((s, i) => (
            <AnimatePresence key={i}>
              {visible > i && (
                <motion.div
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3 }}
                  className="grid grid-cols-4 gap-1 items-center text-xs"
                >
                  <div className="col-span-2 flex items-center gap-1.5">
                    <div className="w-6 h-6 bg-slate-100 rounded-full flex items-center justify-center shrink-0">
                      {s.type === "video" && <Video className="w-3 h-3 text-slate-500" />}
                      {s.type === "image" && <ImageIcon className="w-3 h-3 text-slate-500" />}
                      {s.type === "audio" && <Music className="w-3 h-3 text-slate-500" />}
                      {!s.type && <span className="text-[9px] text-slate-400 font-bold">{s.name[0]}</span>}
                    </div>
                    <span className="text-slate-700 font-medium text-[11px] truncate">{s.name}</span>
                  </div>
                  <span className="text-center font-bold text-slate-700">
                    {s.score !== null ? s.score : <span className="text-slate-300">–</span>}
                  </span>
                  <span className={`text-center text-[10px] font-bold px-1.5 py-0.5 rounded-full ${s.submitted ? "bg-green-50 text-green-600" : "bg-red-50 text-red-500"}`}>
                    {s.submitted ? "Đã nộp" : "Chưa nộp"}
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ZaloHomeworkSection() {
  const scrollToCTA = () =>
    document.getElementById("cta")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section className="py-12 md:py-24 bg-gradient-to-b from-blue-50/60 to-white overflow-hidden relative">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-100/40 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-orange-100/30 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-10 md:mb-16"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <span className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold px-3 py-1 rounded-full mb-4 uppercase tracking-widest">
            <div className="w-4 h-4 bg-[#0068ff] rounded-sm flex items-center justify-center">
              <span className="text-white text-[7px] font-black">Z</span>
            </div>
            Tích hợp Zalo
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4 leading-tight">
            Giao bài tập qua{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0068ff] to-blue-400">
              Zalo Nhóm & Cá nhân
            </span>
          </h2>
          <p className="text-base md:text-lg text-muted-foreground">
            Quản lý bài tập tập trung — Chấm điểm ngay trên hệ thống — Nhắc nhở tự động cho học sinh chưa nộp bài
          </p>
        </motion.div>

        {/* Feature cards */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-12 md:mb-16">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.45 }}
              className={`bg-white rounded-2xl p-4 border shadow-sm hover:shadow-md transition-all duration-300 group cursor-default ${f.borderColor}`}
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 transition-colors duration-300 ${f.color} group-hover:${f.activeColor}`}>
                <f.icon className="w-5 h-5" />
              </div>
              <p className="font-bold text-xs md:text-sm text-foreground leading-tight mb-1">{f.title}</p>
              <p className="text-[11px] text-muted-foreground leading-snug">{f.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Main content: mockup + stats */}
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-start mb-12 md:mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-[#0068ff] rounded-lg flex items-center justify-center">
                <span className="text-white text-sm font-black">Z</span>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-sm">Giao bài trực tiếp trong nhóm</p>
                <p className="text-xs text-slate-500">Học sinh nhận và nộp bài ngay trên Zalo</p>
              </div>
            </div>
            <ZaloMockup />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
                <ClipboardCheck className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="font-bold text-slate-800 text-sm">Tổng hợp & chấm điểm tập trung</p>
                <p className="text-xs text-slate-500">Xem tất cả bài nộp trên một giao diện</p>
              </div>
            </div>
            <StatsPanel />
          </motion.div>
        </div>

        {/* 4-step process */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 md:p-8 mb-10"
        >
          <p className="text-center font-bold text-foreground mb-6 md:mb-8 text-base md:text-lg">
            Quy trình 4 bước đơn giản
          </p>

          {/* Mobile: vertical */}
          <div className="flex flex-col gap-0 md:hidden">
            {steps.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.4 }}
                className="flex items-start gap-4"
              >
                <div className="flex flex-col items-center shrink-0">
                  <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center relative shrink-0">
                    <s.icon className="w-5 h-5 text-[#0068ff]" />
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#0068ff] rounded-full flex items-center justify-center text-[9px] text-white font-bold">
                      {i + 1}
                    </span>
                  </div>
                  {i < steps.length - 1 && (
                    <div className="w-0.5 h-8 bg-gradient-to-b from-blue-300/60 to-transparent mt-1" />
                  )}
                </div>
                <div className="pb-5">
                  <p className="font-bold text-sm text-foreground">{s.label}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{s.sub}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Desktop: horizontal */}
          <div className="hidden md:flex justify-center items-center gap-2">
            {steps.map((s, i) => (
              <div key={i} className="flex items-center">
                <motion.div
                  className="flex flex-col items-center text-center w-36"
                  initial={{ opacity: 0, scale: 0.7 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.14, duration: 0.4, type: "spring", stiffness: 260, damping: 20 }}
                >
                  <div className="w-14 h-14 bg-blue-50 rounded-full flex items-center justify-center mb-3 relative">
                    <s.icon className="w-6 h-6 text-[#0068ff]" />
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#0068ff] rounded-full flex items-center justify-center text-[10px] text-white font-bold">
                      {i + 1}
                    </span>
                  </div>
                  <p className="font-bold text-sm text-foreground">{s.label}</p>
                  <p className="text-xs text-muted-foreground mt-1 leading-snug">{s.sub}</p>
                </motion.div>
                {i < steps.length - 1 && (
                  <motion.div
                    initial={{ opacity: 0, scaleX: 0 }}
                    whileInView={{ opacity: 1, scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.14 + 0.1, duration: 0.3 }}
                    style={{ originX: 0 }}
                    className="mx-2 mb-6"
                  >
                    <ArrowRight className="w-5 h-5 text-blue-300" />
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Bottom CTA bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-gradient-to-r from-[#0068ff] to-blue-500 rounded-2xl px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <div className="flex flex-col md:flex-row items-center gap-3 text-white text-center md:text-left">
            {[
              ["Quản lý dễ dàng", CheckCircle2],
              ["Dạy học hiệu quả", Star],
              ["Tiết kiệm thời gian", Clock],
            ].map(([text, Icon]: any, i) => (
              <div key={i} className="flex items-center gap-1.5">
                <Icon className="w-4 h-4 text-blue-200 shrink-0" />
                <span className="font-bold text-sm md:text-base">{text}</span>
                {i < 2 && <span className="hidden md:block text-blue-300 mx-2">•</span>}
              </div>
            ))}
          </div>
          <Button
            size="lg"
            onClick={scrollToCTA}
            className="h-11 px-7 rounded-full bg-white text-[#0068ff] font-bold hover:bg-blue-50 transition-all duration-300 hover:-translate-y-0.5 shadow-lg shadow-blue-700/20 shrink-0"
          >
            Dùng thử miễn phí
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
