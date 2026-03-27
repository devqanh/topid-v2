import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { Card } from "@/components/ui/card";

export default function Testimonials() {
  const reviews = [
    {
      name: "Chị Lan",
      role: "Chủ trung tâm tiếng Anh – Hà Nội",
      meta: "150 học viên",
      content: "Sau 3 tháng dùng TopID, tự động tính phí + gửi hóa đơn Zalo, công nợ giảm từ 15% xuống còn dưới 2%. Tiết kiệm thời gian kinh khủng!",
      highlight: "-87% công nợ",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop"
    },
    {
      name: "Anh Minh Tuấn",
      role: "Giám đốc Trung tâm Toán tư duy",
      meta: "3 cơ sở tại TP.HCM",
      content: "TopID giúp tôi quản lý cả 3 cơ sở chỉ với 1 nền tảng. Trước đây mỗi cơ sở dùng Excel riêng, đối soát cuối tháng mất 2 ngày. Bây giờ báo cáo tổng hợp real-time, ra quyết định ngay lập tức.",
      highlight: "-2 ngày đối soát/tháng",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop"
    },
    {
      name: "Chị Thu Hà",
      role: "Founder Học viện Năng khiếu ABC",
      meta: "Hà Nội • 200+ học viên",
      content: "AI Chatbot của TopID hoạt động 24/7 thay cho nhân viên CSKH. Phụ huynh nhắn tin lúc 11 giờ đêm vẫn được tư vấn đầy đủ. Tỷ lệ chuyển đổi lead tăng rõ rệt chỉ sau 1 tháng.",
      highlight: "+35% tỷ lệ chuyển đổi",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop"
    }
  ];

  return (
    <section id="testimonials" className="pt-16 md:pt-24 pb-10 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-16">
          <span className="text-primary font-bold tracking-wider uppercase text-sm mb-2 block">
            Đánh giá thực tế
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Đánh giá từ các trung tâm thực tế
          </h2>
          <p className="text-lg text-muted-foreground">
            Hơn 300 chủ trung tâm đã tin chọn phần mềm quản lý giáo dục TopID và thấy sự khác biệt rõ ràng.
          </p>
        </div>

        {/* Mobile: horizontal swipe carousel */}
        <div className="md:hidden">
          <div
            className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {reviews.map((review, index) => (
              <div key={index} className="snap-start shrink-0 w-[80vw] max-w-[300px]">
                <Card className="p-5 h-full bg-white border-none shadow-lg shadow-slate-200/50 flex flex-col justify-between relative overflow-hidden">
                  <div className="absolute top-3 right-3 opacity-10">
                    <Quote className="w-10 h-10 text-primary" />
                  </div>
                  <div>
                    <div className="flex gap-1 mb-3 text-yellow-400">
                      {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-current" />)}
                    </div>
                    <div className="inline-block bg-green-50 text-green-700 text-xs font-bold px-2.5 py-1 rounded-full mb-3 border border-green-100">
                      {review.highlight}
                    </div>
                    <p className="text-slate-700 leading-relaxed mb-4 text-sm">
                      "{review.content}"
                    </p>
                  </div>
                  <div className="flex items-center gap-3 pt-3 border-t border-slate-100">
                    <img src={review.image} alt={review.name} className="w-10 h-10 rounded-full object-cover border-2 border-primary/20" />
                    <div>
                      <h4 className="font-bold text-foreground text-sm">{review.name}</h4>
                      <p className="text-xs text-muted-foreground">{review.role}</p>
                      <p className="text-xs text-primary font-medium">{review.meta}</p>
                    </div>
                  </div>
                </Card>
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-muted-foreground mt-1">← Vuốt để xem thêm →</p>
        </div>

        {/* Desktop: 3-col grid */}
        <div className="hidden md:grid md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Card className="p-8 h-full bg-white border-none shadow-lg shadow-slate-200/50 flex flex-col justify-between relative overflow-hidden">
                <div className="absolute top-4 right-4 opacity-10">
                  <Quote className="w-16 h-16 text-primary" />
                </div>
                <div>
                  <div className="flex gap-1 mb-4 text-yellow-400">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                  </div>
                  <div className="inline-block bg-green-50 text-green-700 text-xs font-bold px-3 py-1 rounded-full mb-4 border border-green-100">
                    {review.highlight}
                  </div>
                  <p className="text-slate-700 leading-relaxed mb-6 text-sm">
                    "{review.content}"
                  </p>
                </div>
                <div className="flex items-center gap-4 pt-4 border-t border-slate-100">
                  <img src={review.image} alt={review.name} className="w-12 h-12 rounded-full object-cover border-2 border-primary/20" />
                  <div>
                    <h4 className="font-bold text-foreground text-sm">{review.name}</h4>
                    <p className="text-xs text-muted-foreground">{review.role}</p>
                    <p className="text-xs text-primary font-medium">{review.meta}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
