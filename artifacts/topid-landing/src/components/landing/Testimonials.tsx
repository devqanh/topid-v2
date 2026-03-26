import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Card } from "@/components/ui/card";

export default function Testimonials() {
  const reviews = [
    {
      name: "Nguyễn Lê Hoàng",
      role: "CEO IELTS Mentor",
      content: "Từ khi dùng TopID, bộ phận kế toán của tôi nhàn hẳn. Không còn tình trạng sai sót học phí, phụ huynh cũng rất thích app vì có thể theo dõi tình hình học tập của con dễ dàng.",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop"
    },
    {
      name: "Trần Thị Minh Tâm",
      role: "Founder Yoga Spring",
      content: "Giao diện rất dễ dùng, nhân viên của tôi chỉ mất 1 buổi để làm quen. Hệ thống xếp lịch học tự động thực sự là cứu cánh, giúp tránh trùng phòng hoàn toàn.",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop"
    },
    {
      name: "Lê Văn Đạt",
      role: "Giám đốc Đào tạo Art Kids",
      content: "Trước đây tính lương cho 50 giáo viên thỉnh giảng bằng Excel rất mệt. TopID giải quyết bài toán này quá xuất sắc. Báo cáo doanh thu realtime giúp tôi quản lý dòng tiền cực tốt.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop"
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Khách hàng nói gì về TopID?
          </h2>
          <p className="text-lg text-muted-foreground">
            Hơn 10,000 chủ trung tâm đã tin chọn TopID để giải phóng bản thân khỏi việc vận hành thủ công.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Card className="p-8 h-full bg-white border-none shadow-lg shadow-slate-200/50 flex flex-col justify-between">
                <div>
                  <div className="flex gap-1 mb-6 text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-current" />
                    ))}
                  </div>
                  <p className="text-slate-700 italic leading-relaxed mb-8">
                    "{review.content}"
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  {/* Testimonial avatar portrait */}
                  <img 
                    src={review.image} 
                    alt={review.name} 
                    className="w-14 h-14 rounded-full object-cover border-2 border-primary/20"
                  />
                  <div>
                    <h4 className="font-bold text-foreground">{review.name}</h4>
                    <p className="text-sm text-muted-foreground">{review.role}</p>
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
