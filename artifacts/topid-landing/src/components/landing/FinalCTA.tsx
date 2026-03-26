import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function FinalCTA() {
  const { toast } = useToast();

  const handleCTA = () => {
    toast({
      title: "Chuyển hướng",
      description: "Đang mở trang đăng ký tài khoản mới...",
    });
  };

  return (
    <section className="py-24 relative overflow-hidden bg-primary text-white">
      {/* Background circles */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 rounded-full bg-accent/20 blur-3xl" />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
            Sẵn sàng để bứt phá doanh thu cho trung tâm của bạn?
          </h2>
          <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
            Hơn 10,000+ trung tâm đã chuyển đổi số thành công cùng TopID. Dùng thử ngay hôm nay, hoàn toàn miễn phí, không rủi ro.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button 
              onClick={handleCTA}
              size="lg" 
              className="h-16 px-10 text-lg font-bold bg-accent hover:bg-accent/90 text-white rounded-full shadow-[0_0_30px_0_rgba(249,115,22,0.4)] hover:shadow-[0_0_40px_0_rgba(249,115,22,0.6)] hover:-translate-y-1 transition-all duration-300 w-full sm:w-auto"
            >
              Bắt đầu dùng thử MIỄN PHÍ
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
          
          <p className="mt-6 text-sm text-blue-200">
            *Không yêu cầu thẻ tín dụng • Setup xong trong 5 phút
          </p>
        </motion.div>
      </div>
    </section>
  );
}
