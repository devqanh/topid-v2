import { motion } from "framer-motion";
import { BarChart3, Users, Calendar, Wallet, MessageCircle, Smartphone, Brain, Phone } from "lucide-react";
import { Card } from "@/components/ui/card";

export default function Features() {
  const featureCategories = [
    {
      icon: Wallet,
      title: "Quản trị tài chính",
      color: "bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white",
      items: [
        "Báo cáo doanh thu real-time",
        "Hóa đơn điện tử chuẩn Thuế",
        "Đối soát giao dịch tự động",
        "Sổ kế toán chuẩn quy định",
      ]
    },
    {
      icon: Users,
      title: "Tuyển sinh & CRM",
      color: "bg-orange-50 text-orange-600 group-hover:bg-orange-600 group-hover:text-white",
      items: [
        "Tích hợp lead từ Facebook, Zalo",
        "01 Zalo dùng chung cho đội sale",
        "Tự động hẹn lịch chăm sóc",
        "Lưu trữ lịch sử trao đổi",
      ]
    },
    {
      icon: Calendar,
      title: "Giảng dạy & Vận hành",
      color: "bg-green-50 text-green-600 group-hover:bg-green-600 group-hover:text-white",
      items: [
        "Thời khóa biểu đa chiều",
        "Điểm danh QR / Face ID",
        "Đánh giá học viên 360°",
        "Thi trắc nghiệm trên điện thoại",
      ]
    },
    {
      icon: BarChart3,
      title: "Hiệu suất trung tâm",
      color: "bg-purple-50 text-purple-600 group-hover:bg-purple-600 group-hover:text-white",
      items: [
        "Dashboard tổng quan",
        "Đo lường hiệu quả sale",
        "Phân tích kênh marketing",
        "Phân quyền nhân sự rõ ràng",
      ]
    },
    {
      icon: MessageCircle,
      title: "Chăm sóc phụ huynh",
      color: "bg-teal-50 text-teal-600 group-hover:bg-teal-600 group-hover:text-white",
      items: [
        "Tự động kết bạn Zalo",
        "Thông báo điểm danh hàng ngày",
        "Gửi hóa đơn & QR thanh toán",
        "Chúc mừng sinh nhật học viên",
      ]
    },
    {
      icon: Wallet,
      title: "Thu học phí thông minh",
      color: "bg-yellow-50 text-yellow-600 group-hover:bg-yellow-600 group-hover:text-white",
      items: [
        "Thiết lập học phí linh hoạt",
        "QR thanh toán tự động",
        "Nhắc phí qua Zalo",
        "Xuất hóa đơn điện tử chuẩn thuế",
      ]
    },
  ];

  const highlights = [
    {
      icon: Brain,
      title: "AI Chatbot 24/7",
      description: "Trợ lý tư vấn tự động qua Zalo & Website. Trả lời phụ huynh lúc nửa đêm, không bỏ lỡ cơ hội tuyển sinh. Giảm 80% khối lượng CSKH lặp lại.",
      badge: "AI-Powered"
    },
    {
      icon: Phone,
      title: "Tổng đài CRM chuyên nghiệp",
      description: "Đấu nối nhiều số (di động, máy bàn, 1900, 1800) về 1 tổng đài. Ghi âm tự động 100%, brandname trung tâm hiển thị khi gọi đến phụ huynh.",
      badge: "Tính năng mới"
    },
    {
      icon: Smartphone,
      title: "App TopID Android & iOS",
      description: "Chat Zalo với phụ huynh, điểm danh 1 chạm, thu tiền tại lớp, nhận thông báo realtime mọi lúc mọi nơi.",
      badge: "Mobile App"
    }
  ];

  return (
    <section id="features" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-bold tracking-wider uppercase text-sm mb-2 block">
            Tính năng cốt lõi
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Hệ thống quản lý <span className="text-primary">toàn diện</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Tất cả những gì trung tâm cần để vận hành hiệu quả — trong một nền tảng duy nhất.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {featureCategories.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Card className="p-6 h-full border border-border/50 shadow-sm hover:shadow-md hover:border-primary/20 hover:-translate-y-1 transition-all duration-300 group">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors duration-300 ${feature.color}`}>
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-3">{feature.title}</h3>
                <ul className="space-y-1.5">
                  {feature.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary/60 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Highlight features */}
        <div className="border-t border-border/50 pt-16">
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold text-foreground">Tính năng nổi bật độc quyền</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {highlights.map((h, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.5 }}
                className="relative bg-gradient-to-br from-primary/5 to-blue-50 rounded-2xl p-6 border border-primary/10"
              >
                <span className="absolute top-4 right-4 text-xs font-bold bg-primary/10 text-primary px-2 py-0.5 rounded-full">
                  {h.badge}
                </span>
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                  <h.icon className="w-6 h-6 text-primary" />
                </div>
                <h4 className="text-lg font-bold text-foreground mb-2">{h.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{h.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
