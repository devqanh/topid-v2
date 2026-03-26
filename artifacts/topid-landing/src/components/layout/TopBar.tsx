import { useState, useEffect } from "react";
import { X } from "lucide-react";

const ITEMS = [
  "🎁 Tháng này MIỄN PHÍ tích hợp hóa đơn điện tử — tiết kiệm đến 2 triệu đồng phí setup",
  "⚡ Chỉ còn 7 suất onboarding 1-1 miễn phí cùng chuyên gia TopID trong tháng 4",
  "🔥 Miễn phí toàn bộ phí triển khai cho 50 trung tâm đăng ký sớm",
  "📱 Tích hợp Zalo cá nhân tự động — thông báo học phí không cần SMS tốn tiền",
];

const marqueeText = [...ITEMS, ...ITEMS];

export default function TopBar() {
  const [dismissed, setDismissed] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (dismissed) return null;

  return (
    <div
      className="fixed top-0 left-0 right-0 z-[60] h-10 bg-gradient-to-r from-primary via-orange-500 to-amber-500 flex items-center overflow-hidden transition-transform duration-300"
      style={{ transform: scrolled ? "translateY(-100%)" : "translateY(0)" }}
    >
      {/* Scrolling text area */}
      <div className="flex-1 overflow-hidden min-w-0 relative">
        <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-primary to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-amber-500 to-transparent z-10 pointer-events-none" />
        <div className="marquee-track select-none">
          {marqueeText.map((item, i) => (
            <span key={i} className="text-white text-sm font-semibold whitespace-nowrap px-10">
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* CTA */}
      <button
        onClick={() => document.getElementById("cta")?.scrollIntoView({ behavior: "smooth" })}
        className="shrink-0 bg-white text-primary text-xs font-extrabold px-4 h-7 rounded-full mx-3 hover:bg-orange-50 active:scale-95 transition-transform whitespace-nowrap shadow-sm"
      >
        Đăng ký ngay →
      </button>

      {/* Close */}
      <button
        onClick={() => setDismissed(true)}
        className="shrink-0 text-white/80 hover:text-white mr-2 p-1 rounded transition-colors"
        aria-label="Đóng"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
