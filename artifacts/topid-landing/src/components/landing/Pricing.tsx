import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

export default function Pricing() {
  const { toast } = useToast();

  const handleRegister = (plan: string) => {
    toast({
      title: `Đăng ký gói ${plan}`,
      description: "Chuyển hướng đến trang thanh toán an toàn.",
    });
  };

  const plans = [
    {
      name: "Cơ bản",
      price: "299.000đ",
      period: "/tháng",
      description: "Phù hợp cho trung tâm mới mở, quy mô nhỏ.",
      popular: false,
      features: [
        "Quản lý tối đa 200 học viên",
        "Xếp lịch học cơ bản",
        "Thu chi & in biên lai",
        "Báo cáo doanh thu chuẩn",
        "Hỗ trợ qua Email",
      ],
      notIncluded: [
        "App Mobile cho phụ huynh",
        "Tính lương giáo viên tự động",
        "Gửi Zalo ZNS tự động",
      ]
    },
    {
      name: "Chuyên nghiệp",
      price: "599.000đ",
      period: "/tháng",
      description: "Dành cho trung tâm đang phát triển mạnh.",
      popular: true,
      features: [
        "Quản lý KHÔNG GIỚI HẠN học viên",
        "Toàn bộ tính năng gói Cơ bản",
        "App Mobile cho phụ huynh",
        "Tính lương & hoa hồng tự động",
        "Tích hợp Zalo ZNS & SMS",
        "Hỗ trợ 1-1 qua Zalo 24/7",
      ],
      notIncluded: []
    },
    {
      name: "Doanh nghiệp",
      price: "Liên hệ",
      period: "",
      description: "Hệ thống chuỗi, yêu cầu tính năng đặc thù.",
      popular: false,
      features: [
        "Mọi tính năng gói Chuyên nghiệp",
        "Tùy chỉnh tính năng theo yêu cầu",
        "API tích hợp hệ thống ngoài",
        "Quản lý nhiều chi nhánh (chuỗi)",
        "Server riêng & Bảo mật cao cấp",
        "Chuyên viên triển khai tận nơi",
      ],
      notIncluded: []
    }
  ];

  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Bảng giá minh bạch, linh hoạt
          </h2>
          <p className="text-lg text-muted-foreground">
            Bắt đầu với gói phù hợp và nâng cấp khi trung tâm của bạn mở rộng.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className={`h-full ${plan.popular ? 'md:-mt-8 md:mb-8' : ''}`}
            >
              <Card className={`relative p-8 h-full flex flex-col ${
                plan.popular 
                  ? 'border-2 border-primary shadow-2xl shadow-blue-900/10' 
                  : 'border border-border/60 shadow-lg'
              }`}>
                {plan.popular && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-accent to-orange-400 text-white px-4 py-1 rounded-full text-sm font-bold shadow-md">
                    PHỔ BIẾN NHẤT
                  </div>
                )}
                
                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-foreground mb-2">{plan.name}</h3>
                  <p className="text-muted-foreground text-sm h-10">{plan.description}</p>
                </div>
                
                <div className="mb-8">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-extrabold text-foreground">{plan.price}</span>
                    <span className="text-muted-foreground font-medium">{plan.period}</span>
                  </div>
                </div>

                <Button 
                  onClick={() => handleRegister(plan.name)}
                  className={`w-full mb-8 h-12 rounded-xl font-bold text-base transition-all duration-300 ${
                    plan.popular 
                      ? 'bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/25' 
                      : 'bg-secondary hover:bg-slate-200 text-foreground'
                  }`}
                >
                  {plan.price === "Liên hệ" ? "Nhận tư vấn" : "Bắt đầu dùng thử"}
                </Button>

                <div className="space-y-4 flex-1">
                  {plan.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                      <span className="text-slate-700 text-sm">{feature}</span>
                    </div>
                  ))}
                  {plan.notIncluded.map((feature, i) => (
                    <div key={i} className="flex items-start gap-3 opacity-50">
                      <X className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                      <span className="text-slate-500 text-sm line-through">{feature}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
