import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, PlayCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Hero() {
  const { toast } = useToast();

  const handlePrimaryCTA = () => {
    toast({
      title: "Đăng ký thành công!",
      description: "Chuyên viên của chúng tôi sẽ liên hệ bạn trong vòng 5 phút.",
    });
    document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSecondaryCTA = () => {
    toast({
      title: "Đang tải video demo...",
      description: "Vui lòng đợi giây lát.",
    });
  };

  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background effects */}
      <div className="absolute top-0 inset-x-0 h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-100/50 via-background to-background -z-10" />
      <div className="absolute top-1/4 -right-64 w-96 h-96 bg-primary/20 rounded-full blur-3xl opacity-50 -z-10" />
      <div className="absolute bottom-1/4 -left-64 w-96 h-96 bg-accent/10 rounded-full blur-3xl opacity-50 -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-primary font-medium text-sm mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Phần mềm quản lý trung tâm #1 Việt Nam
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-foreground leading-[1.1] tracking-tight mb-6">
              Vận hành trung tâm <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">
                tự động & chuyên nghiệp
              </span>
            </h1>
            
            <p className="text-lg sm:text-xl text-muted-foreground mb-8 leading-relaxed">
              Quản lý học viên, xếp lịch học, thu chi, nhân sự — tất cả trong một nền tảng. Tiết kiệm 3 giờ/ngày, tăng doanh thu 40%.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <Button 
                onClick={handlePrimaryCTA}
                size="lg" 
                className="h-14 px-8 text-base bg-accent hover:bg-accent/90 text-white rounded-full shadow-[0_0_20px_0_rgba(249,115,22,0.3)] hover:shadow-[0_0_30px_0_rgba(249,115,22,0.5)] hover:-translate-y-1 transition-all duration-300"
              >
                Dùng thử MIỄN PHÍ 14 ngày
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button 
                onClick={handleSecondaryCTA}
                size="lg" 
                variant="outline" 
                className="h-14 px-8 text-base rounded-full border-2 hover:bg-muted transition-all duration-300"
              >
                <PlayCircle className="w-5 h-5 mr-2 text-primary" />
                Xem demo ngay
              </Button>
            </div>
            
            <div className="flex flex-wrap items-center gap-y-3 gap-x-6 text-sm text-muted-foreground font-medium">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-500" />
                <span>Không cần thẻ tín dụng</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-500" />
                <span>Hỗ trợ 24/7</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-500" />
                <span>Cài đặt trong 5 phút</span>
              </div>
            </div>
          </motion.div>

          {/* Hero Image / Mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative lg:ml-10"
          >
            <div className="relative rounded-2xl bg-white shadow-2xl shadow-blue-900/10 border border-border/50 overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-white/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              <img 
                src={`${import.meta.env.BASE_URL}images/dashboard-mockup.png`} 
                alt="TopID Dashboard" 
                className="w-full h-auto object-cover object-left-top transform group-hover:scale-[1.02] transition-transform duration-700"
              />
            </div>
            
            {/* Floating badge */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.5 }}
              className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-lg border border-border flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-accent font-bold text-xl">
                +40%
              </div>
              <div>
                <p className="text-sm font-bold text-foreground">Tăng trưởng</p>
                <p className="text-xs text-muted-foreground">Doanh thu tháng này</p>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
