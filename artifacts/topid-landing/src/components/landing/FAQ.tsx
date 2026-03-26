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
      question: "Phần mềm TopID có dễ sử dụng không?",
      answer: "TopID được thiết kế với giao diện cực kỳ thân thiện và trực quan. Bất kỳ nhân viên nào kể cả không rành công nghệ cũng có thể sử dụng thành thạo sau 30 phút làm quen. Chúng tôi có đội ngũ hỗ trợ 1-1 trong suốt quá trình."
    },
    {
      question: "Dữ liệu trung tâm của tôi có được bảo mật không?",
      answer: "Tuyệt đối an toàn. TopID sử dụng máy chủ Amazon Web Services (AWS) với chuẩn bảo mật cao nhất. Dữ liệu được mã hóa và sao lưu tự động hàng ngày. Chỉ có chủ trung tâm và người được phân quyền mới có quyền truy cập."
    },
    {
      question: "Có giới hạn số lượng thiết bị đăng nhập không?",
      answer: "Không giới hạn! Bạn có thể đăng nhập trên máy tính, laptop, máy tính bảng hay điện thoại cùng lúc mà không phát sinh thêm chi phí."
    },
    {
      question: "Tôi đang dùng file Excel, chuyển qua TopID có mất dữ liệu không?",
      answer: "Hoàn toàn không. TopID có tính năng import hàng loạt dữ liệu từ file Excel chỉ bằng 1 click. Đội ngũ kỹ thuật của chúng tôi sẽ hỗ trợ bạn làm việc này hoàn toàn miễn phí."
    },
    {
      question: "Hết 14 ngày dùng thử, tôi có bị tính phí tự động không?",
      answer: "Không. TopID KHÔNG yêu cầu bạn nhập thẻ tín dụng khi đăng ký dùng thử. Khi hết 14 ngày, nếu bạn thấy hài lòng và muốn tiếp tục sử dụng, bạn mới tiến hành thanh toán gia hạn."
    }
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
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
      </div>
    </section>
  );
}
