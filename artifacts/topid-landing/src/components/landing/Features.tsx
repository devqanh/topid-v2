import { motion } from "framer-motion";
import { Users, Calendar, Wallet, BarChart3, Smartphone, HeadphonesIcon } from "lucide-react";
import { Card } from "@/components/ui/card";

export default function Features() {
  const features = [
    {
      icon: Users,
      title: "Quản lý Học viên Toàn diện",
      description: "Lưu trữ hồ sơ, lịch sử học tập, lộ trình và đánh giá điểm số. Nhắc nhở gia hạn tự động."
    },
    {
      icon: Calendar,
      title: "Xếp Lịch Học Thông minh",
      description: "Xếp lịch tự động, tránh trùng lặp phòng học/giáo viên. Quản lý điểm danh dễ dàng qua App."
    },
    {
      icon: Wallet,
      title: "Thu Chi & Tài chính",
      description: "Tạo phiếu thu/chi nhanh chóng, tự động tính lương giáo viên, theo dõi công nợ chính xác 100%."
    },
    {
      icon: BarChart3,
      title: "Báo cáo Real-time",
      description: "Hệ thống báo cáo doanh thu, số lượng học viên trực quan giúp chủ trung tâm ra quyết định kịp thời."
    },
    {
      icon: Smartphone,
      title: "App Mobile cho Phụ huynh",
      description: "Cập nhật tình hình học tập, đóng học phí online, nhận thông báo ngay trên điện thoại."
    },
    {
      icon: HeadphonesIcon,
      title: "Chăm sóc Khách hàng",
      description: "Gửi SMS/Zalo ZNS tự động chúc mừng sinh nhật, nhắc lịch học, báo điểm số chuyên nghiệp."
    }
  ];

  return (
    <section id="features" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-bold tracking-wider uppercase text-sm mb-2 block">
            Tính năng nổi bật
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Giải pháp toàn diện cho <br/>trung tâm của bạn
          </h2>
          <p className="text-lg text-muted-foreground">
            Mọi công cụ bạn cần để vận hành trung tâm trơn tru đều có sẵn trên TopID.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Card className="p-8 h-full border border-border/50 shadow-sm hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:border-primary/20 hover:-translate-y-1 transition-all duration-300 group">
                <div className="w-14 h-14 bg-blue-50 text-primary rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <feature.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
