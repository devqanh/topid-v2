import { motion } from "framer-motion";
import { AlertCircle, Clock, TrendingDown, Users } from "lucide-react";
import { Card } from "@/components/ui/card";

export default function PainPoints() {
  const painPoints = [
    {
      icon: Clock,
      title: "Quản lý thủ công mất thời gian",
      description: "Mất hàng giờ mỗi ngày để điểm danh, xếp lịch bằng Excel và Zalo."
    },
    {
      icon: Users,
      title: "Khó theo dõi học viên",
      description: "Thông tin rải rác, không nắm rõ tình trạng đóng học phí, sắp hết hạn."
    },
    {
      icon: TrendingDown,
      title: "Thất thoát doanh thu",
      description: "Kế toán tính nhầm, quên thu học phí, không có báo cáo tài chính rõ ràng."
    },
    {
      icon: AlertCircle,
      title: "Nhân sự thiếu chuyên nghiệp",
      description: "Phụ huynh phàn nàn vì thông tin sai lệch, trải nghiệm dịch vụ kém."
    }
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Bạn đang <span className="text-red-500">đau đầu</span> với những vấn đề này?
          </h2>
          <p className="text-lg text-muted-foreground">
            Quản lý trung tâm ngày càng phình to, cách làm cũ không còn hiệu quả khiến bạn mệt mỏi và trung tâm chậm phát triển.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {painPoints.map((point, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Card className="p-6 h-full bg-white hover:shadow-lg transition-shadow duration-300 border-red-100 hover:border-red-200">
                <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center mb-6">
                  <point.icon className="w-6 h-6 text-red-500" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-3">{point.title}</h3>
                <p className="text-slate-600 leading-relaxed">{point.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
