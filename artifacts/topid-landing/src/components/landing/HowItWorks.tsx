import { motion } from "framer-motion";
import { UserPlus, Settings, Trophy, ArrowRight } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      icon: UserPlus,
      title: "1. Đăng ký & Kích hoạt",
      description: "Tạo tài khoản miễn phí trong 1 phút. Cung cấp thông tin cơ bản về trung tâm của bạn."
    },
    {
      icon: Settings,
      title: "2. Setup hệ thống",
      description: "Đội ngũ chuyên viên sẽ hỗ trợ nhập liệu học viên, xếp lịch và tùy chỉnh theo quy trình của bạn."
    },
    {
      icon: Trophy,
      title: "3. Quản lý thành công",
      description: "Bắt đầu vận hành trung tâm hoàn toàn tự động, theo dõi báo cáo và nhìn doanh thu tăng trưởng."
    }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/40 via-slate-900 to-slate-900" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Bắt đầu số hóa chỉ với 3 bước đơn giản
          </h2>
          <p className="text-lg text-slate-300">
            Không cần kiến thức IT. Giao diện thân thiện, đội ngũ hỗ trợ 1-1 đồng hành cùng bạn.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          {/* Connecting lines for desktop */}
          <div className="hidden md:block absolute top-1/4 left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-blue-500/0 via-blue-500/50 to-blue-500/0 z-0" />
          
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="relative z-10 flex flex-col items-center text-center"
            >
              <div className="w-20 h-20 bg-slate-800 border-2 border-primary rounded-full flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(37,99,235,0.3)]">
                <step.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-4">{step.title}</h3>
              <p className="text-slate-400 leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
