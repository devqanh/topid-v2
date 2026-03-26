import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Phone } from "lucide-react";

export default function FinalCTA() {
  const handleCTA = () => {
    window.open("https://topid.vn/#cta", "_blank");
  };

  const handleConsult = () => {
    window.open("https://topid.vn/#cta", "_blank");
  };

  return (
    <section id="cta" className="py-24 relative overflow-hidden bg-primary text-white">
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 rounded-full bg-accent/20 blur-3xl" />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-block bg-white/10 border border-white/20 text-white text-sm font-bold px-4 py-1.5 rounded-full mb-6">
            Dùng thử miễn phí 30 ngày — Không cần thẻ tín dụng
          </div>

          <h2 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
            Bắt đầu vận hành trung tâm chuyên nghiệp hơn ngay hôm nay
          </h2>
          <p className="text-xl text-blue-100 mb-4 max-w-2xl mx-auto">
            Hơn 300 trung tâm giáo dục đã tin dùng TopID. Tự động hóa 80% quy trình, tăng doanh thu +25% sau 3 tháng.
          </p>
          <p className="text-base text-blue-200 mb-10 max-w-xl mx-auto">
            Chuyên viên sẽ tư vấn 1-1, hỗ trợ setup và import dữ liệu từ Excel hoàn toàn <strong>miễn phí</strong>.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button 
              onClick={handleCTA}
              size="lg" 
              className="h-16 px-10 text-lg font-bold bg-accent hover:bg-accent/90 text-white rounded-full shadow-[0_0_30px_0_rgba(249,115,22,0.4)] hover:shadow-[0_0_40px_0_rgba(249,115,22,0.6)] hover:-translate-y-1 transition-all duration-300 w-full sm:w-auto"
            >
              Dùng thử MIỄN PHÍ 30 ngày
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button
              onClick={handleConsult}
              size="lg"
              variant="outline"
              className="h-16 px-10 text-lg font-bold text-white border-white/30 hover:bg-white/10 rounded-full w-full sm:w-auto transition-all duration-300"
            >
              <Phone className="w-5 h-5 mr-2" />
              Nhận tư vấn chuyên sâu 1-1
            </Button>
          </div>
          
          <p className="mt-8 text-sm text-blue-200">
            Không yêu cầu thẻ tín dụng • Dùng thử 30 ngày • Hỗ trợ setup miễn phí
          </p>
        </motion.div>
      </div>
    </section>
  );
}
