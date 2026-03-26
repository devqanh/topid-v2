import { Link } from "wouter";
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 pt-20 pb-10 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2 group">
              <img 
                src={`${import.meta.env.BASE_URL}images/logo-icon.png`} 
                alt="TopID Logo" 
                className="w-8 h-8 object-contain brightness-0 invert"
              />
              <span className="font-display font-bold text-2xl tracking-tight text-white">
                Top<span className="text-primary">ID</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              Phần mềm quản lý trung tâm toàn diện số 1 Việt Nam. Giúp bạn số hóa quy trình, tối ưu vận hành và tăng trưởng doanh thu vượt bậc.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Giải pháp</h4>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-white transition-colors">Trung tâm Tiếng Anh</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Trung tâm Năng khiếu</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Trung tâm Gia sư</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Trung tâm Yoga & Fitness</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Doanh nghiệp Đào tạo</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Công ty</h4>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-white transition-colors">Về chúng tôi</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Tuyển dụng</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Blog & Tin tức</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Khách hàng</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Bảng giá</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Liên hệ</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span>1900 1234 (Hỗ trợ 24/7)</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span>hotro@topid.vn</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span>Tòa nhà Vincom Center, 72 Lê Thánh Tôn, Quận 1, TP. HCM</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} TopID.vn. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-slate-500">
            <a href="#" className="hover:text-white transition-colors">Chính sách bảo mật</a>
            <a href="#" className="hover:text-white transition-colors">Điều khoản sử dụng</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
