import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function FAQ() {
  const faqs = [
    {
      question: "Sử dụng TopID có khó không?",
      answer: "TopID được thiết kế với giao diện cực kỳ thân thiện và trực quan. Bất kỳ nhân viên nào kể cả không rành công nghệ cũng có thể sử dụng thành thạo sau 30 phút làm quen. Chúng tôi có đội ngũ hỗ trợ 1-1 trong suốt quá trình triển khai."
    },
    {
      question: "Tôi có thể chuyển dữ liệu từ Excel sang TopID không?",
      answer: "Hoàn toàn có thể. TopID có tính năng import hàng loạt dữ liệu từ file Excel chỉ bằng 1 click. Đội ngũ kỹ thuật của chúng tôi sẽ hỗ trợ bạn làm việc này hoàn toàn miễn phí trong quá trình onboarding."
    },
    {
      question: "Có thể phân quyền theo vai trò và chi nhánh không?",
      answer: "Có. TopID hỗ trợ phân quyền chi tiết theo vai trò (chủ trung tâm, quản lý, giáo viên, kế toán, sale) và theo từng chi nhánh. Mỗi nhân viên chỉ thấy và thao tác với dữ liệu trong phạm vi quyền hạn của mình."
    },
    {
      question: "TopID có hỗ trợ thanh toán học phí và hóa đơn điện tử không?",
      answer: "Có. TopID hỗ trợ đầy đủ: QR thanh toán tự động, xác nhận chuyển khoản tự động, xuất hóa đơn điện tử chuẩn Thuế (HĐĐT), gửi hóa đơn qua Zalo. Hệ thống hỗ trợ nhiều hình thức thu: theo buổi, theo tháng, trọn khóa, combo gói."
    },
    {
      question: "Dữ liệu trung tâm của tôi có được bảo mật không?",
      answer: "Tuyệt đối an toàn. TopID sử dụng máy chủ với chuẩn bảo mật cao nhất. Dữ liệu được mã hóa và sao lưu tự động hàng ngày. Chỉ có chủ trung tâm và người được phân quyền mới có quyền truy cập vào hệ thống."
    },
    {
      question: "Hết 30 ngày dùng thử, tôi có bị tính phí tự động không?",
      answer: "Không. TopID KHÔNG yêu cầu bạn nhập thẻ tín dụng khi đăng ký dùng thử. Khi hết 30 ngày, nếu bạn thấy hài lòng và muốn tiếp tục sử dụng, bạn mới tiến hành thanh toán gia hạn. Không có bất kỳ khoản phí ẩn nào."
    }
  ];

  return (
    <section id="faq" className="pt-10 pb-24 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-primary font-bold tracking-wider uppercase text-sm mb-2 block">FAQ</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Câu hỏi thường gặp
          </h2>
          <p className="text-lg text-muted-foreground">
            Giải đáp những thắc mắc phổ biến nhất của các chủ trung tâm.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-2xl shadow-sm border border-border/50 p-6 md:p-8"
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left text-base md:text-lg font-semibold hover:text-primary transition-colors py-4">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>

        {/* Zalo group + ebook banner */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-12 rounded-3xl overflow-hidden bg-gradient-to-r from-[#0068FF] to-[#0090FF] shadow-xl shadow-blue-500/20"
        >
          <div className="flex flex-col md:flex-row items-center gap-6 p-6 md:p-8">
            {/* Ebook image — crop top black strip, show book covers */}
            <div className="shrink-0 w-56 md:w-64 rounded-2xl overflow-hidden shadow-xl" style={{ height: "220px" }}>
              <img
                src={`${import.meta.env.BASE_URL}images/ebook-zalo.png`}
                alt="Ebook marketing và thuế cho trung tâm"
                className="w-full h-full object-cover object-bottom"
              />
            </div>

            {/* Text + CTA */}
            <div className="flex-1 text-center md:text-left">
              <span className="inline-block bg-white/20 text-white text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3">
                Tặng miễn phí
              </span>
              <h3 className="text-2xl md:text-3xl font-extrabold text-white leading-tight mb-2">
                Tham gia nhóm Zalo — nhận ngay 2 Ebook
              </h3>
              <p className="text-blue-100 text-base mb-6 max-w-lg">
                <strong className="text-white">Cẩm nang Marketing A-Z</strong> &amp; <strong className="text-white">Thuế &amp; BHXH cho trung tâm</strong> — biên soạn bởi đội ngũ topID.vn, cập nhật 2026.
              </p>
              <a
                href="https://zalo.me/g/djwuulns0aazmnbotp0s"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 bg-white text-[#0068FF] font-bold text-base px-7 py-3.5 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 active:scale-95"
              >
                <svg viewBox="0 0 48 48" className="w-5 h-5 shrink-0" fill="none">
                  <rect width="48" height="48" rx="24" fill="#0068FF"/>
                  <text x="50%" y="54%" dominantBaseline="middle" textAnchor="middle" fill="white" fontSize="22" fontWeight="bold" fontFamily="Arial">Z</text>
                </svg>
                Tham gia nhóm Zalo ngay
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
