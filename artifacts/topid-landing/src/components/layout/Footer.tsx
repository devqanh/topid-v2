import { Link } from "wouter";
import { Facebook, Linkedin, Instagram, Mail, Phone, MapPin } from "lucide-react";
import logoSrc from "@/assets/logo.png";

export default function Footer() {
  return (
    <footer className="bg-slate-900 pt-20 pb-10 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-12 mb-16">
          
          <div className="space-y-6">
            <Link href="/" className="flex items-center group">
              <img
                src={logoSrc}
                alt="TopID Logo"
                className="h-9 w-auto object-contain brightness-0 invert group-hover:scale-105 transition-transform duration-300"
              />
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              Phần mềm quản lý trung tâm toàn diện dành riêng cho các trung tâm đào tạo thế hệ mới. Tự động hóa 80% quy trình vận hành.
            </p>
            <div className="flex gap-4">
              {[
                { Icon: Facebook, href: "https://www.facebook.com/topid.vn" },
                { Icon: Instagram, href: "https://topid.vn" },
                { Icon: Linkedin, href: "https://topid.vn" },
              ].map(({ Icon, href }, i) => (
                <a key={i} href={href} target="_blank" rel="noreferrer"
                  className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Giải pháp + Sản phẩm: side-by-side on mobile, individual cols on desktop */}
          <div className="grid grid-cols-2 lg:contents gap-8">
            <div>
              <h4 className="text-white font-semibold mb-4 lg:mb-6">Giải pháp</h4>
              <ul className="space-y-3 lg:space-y-4">
                {["Trung tâm Tiếng Anh", "Trung tâm Năng khiếu", "Trung tâm Gia sư", "Trung tâm Yoga & Fitness", "Doanh nghiệp Đào tạo"].map((item) => (
                  <li key={item}><a href="https://topid.vn" target="_blank" rel="noreferrer" className="hover:text-white transition-colors text-sm">{item}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4 lg:mb-6">Sản phẩm</h4>
              <ul className="space-y-3 lg:space-y-4">
                {["Tính năng", "AI Chatbot", "Tổng đài CRM", "App Mobile", "Chấm thi tự động"].map((item) => (
                  <li key={item}><a href="https://topid.vn" target="_blank" rel="noreferrer" className="hover:text-white transition-colors text-sm">{item}</a></li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Liên hệ</h4>
            <ul className="space-y-4 mb-6">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <a href="tel:0327239691" className="text-sm hover:text-white transition-colors">032.723.9691</a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <a href="mailto:info@topid.vn" className="text-sm hover:text-white transition-colors">info@topid.vn</a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span className="text-sm leading-relaxed">349 P. Vũ Tông Phan, Khương Đình, Thanh Xuân, Hà Nội</span>
              </li>
            </ul>
            {/* Quick call button */}
            <a
              href="tel:0327239691"
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-white text-sm font-bold px-5 py-2.5 rounded-full transition-all duration-300 shadow-lg shadow-orange-900/30 hover:-translate-y-0.5"
            >
              <Phone className="w-4 h-4" />
              Gọi ngay 032.723.9691
            </a>
          </div>

        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col gap-3">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
            <div className="space-y-1">
              <p className="text-sm font-semibold text-slate-300 uppercase tracking-wide">
                Công ty Cổ phần Công nghệ TopID
              </p>
              <p className="text-xs text-slate-500">
                Mã số thuế: <span className="text-slate-400 font-medium">0111476330</span>
                <span className="mx-2 text-slate-700">•</span>
                © {new Date().getFullYear()} TopID.vn. All rights reserved.
              </p>
            </div>
            <div className="flex gap-6 text-sm text-slate-500">
              <a href="https://topid.vn" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">Chính sách bảo mật</a>
              <a href="https://topid.vn" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">Điều khoản sử dụng</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
