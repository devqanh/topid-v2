import { motion } from "framer-motion";
import { AlertTriangle, BookOpen, DollarSign, Eye, TrendingUp, FileText } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function PainPoints() {
  const painPoints = [
    {
      icon: BookOpen,
      title: "Quy trình rối tung",
      description: "Vẫn dùng sổ sách, Excel… càng nhiều việc càng cần nhiều nhân sự, tốn chi phí vận hành."
    },
    {
      icon: DollarSign,
      title: "Đau đầu với học phí",
      description: "Tính tay, nhắc thủ công, công nợ lằng nhằng, thất thoát doanh thu mỗi tháng."
    },
    {
      icon: AlertTriangle,
      title: "Nhân sự kiệt sức",
      description: "Sale nhắn tin cả ngày, giáo viên cập nhật tay, kế toán đối soát giấy tờ — sai sót nhiều."
    },
    {
      icon: Eye,
      title: '"Mù" dữ liệu',
      description: "Không tính được doanh thu, công nợ, lớp nào lời lỗ — khó đưa ra quyết định đúng."
    },
    {
      icon: TrendingUp,
      title: "Đối thủ vượt mặt",
      description: "Các trung tâm khác đã áp dụng công nghệ, tự động hóa quy trình và tăng trưởng nhanh hơn bạn."
    },
    {
      icon: FileText,
      title: "Rủi ro pháp lý",
      description: "Nhà nước siết chặt: yêu cầu hóa đơn điện tử, báo cáo thuế chuẩn quy định — không đáp ứng là phạt."
    }
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-red-500 font-bold tracking-wider uppercase text-sm mb-2 block">
            Vấn đề thực tế
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Thực tế <span className="text-red-500">"đau đầu"</span> của các trung tâm
          </h2>
          <p className="text-lg text-muted-foreground">
            Trung tâm kiệt quệ, bạn mệt mỏi, tiền bay, học viên bỏ, đối thủ vượt mặt.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {painPoints.map((point, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Card className="p-6 h-full bg-white hover:shadow-lg transition-shadow duration-300 border-red-100 hover:border-red-200">
                <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center mb-4">
                  <point.icon className="w-6 h-6 text-red-500" />
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-2">{point.title}</h3>
                <p className="text-slate-600 leading-relaxed text-sm">{point.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <Button
            size="lg"
            onClick={() => document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })}
            className="h-12 px-8 rounded-full bg-primary text-white hover:bg-primary/90 transition-all duration-300"
          >
            Xem ngay giải pháp từ TopID →
          </Button>
        </div>
      </div>
    </section>
  );
}
