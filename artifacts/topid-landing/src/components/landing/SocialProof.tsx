import { motion } from "framer-motion";

export default function SocialProof() {
  const centerTypes = [
    "Trung tâm Anh ngữ",
    "Trung tâm Toán tư duy",
    "Trung tâm Năng khiếu",
    "Trung tâm Lập trình",
    "Trung tâm Thể thao",
    "Trung tâm Âm nhạc",
    "Trung tâm Ngoại ngữ",
    "Học viện Kỹ năng",
  ];

  return (
    <section className="py-10 bg-white border-y border-border/50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-base font-bold mb-2">
          <span className="text-primary">TopID</span> — Phần mềm quản lý trung tâm hiện đại · toàn diện
        </p>
        <p className="text-center text-sm font-semibold text-muted-foreground mb-8 uppercase tracking-wider">
          Được tin dùng bởi 300+ trung tâm giáo dục toàn quốc
        </p>
        
        <div className="relative overflow-hidden">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="flex gap-10 whitespace-nowrap"
          >
            {[...centerTypes, ...centerTypes].map((name, i) => (
              <div
                key={i}
                className="flex items-center gap-2 text-base font-bold text-slate-500"
              >
                <span className="w-2 h-2 rounded-full bg-primary/40 inline-block" />
                {name}
              </div>
            ))}
          </motion.div>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-6 text-center">
          {[
            { value: "300+", label: "Trung tâm tin dùng" },
            { value: "7,680+", label: "Học viên quản lý" },
            { value: "76,800+", label: "Hóa đơn đã xử lý" },
          ].map((stat, i) => (
            <div key={i} className="flex items-center gap-2 bg-slate-50 rounded-full px-5 py-2 border border-slate-100">
              <span className="font-extrabold text-primary text-lg">{stat.value}</span>
              <span className="text-slate-500 text-sm">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
