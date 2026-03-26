import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Menu, X, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleCTA = () => {
    window.open("https://topid.vn/#cta", "_blank");
    setIsMobileMenuOpen(false);
  };

  const navLinks = [
    { name: "Tính năng", href: "#features" },
    { name: "Giải pháp", href: "#how-it-works" },
    { name: "Khách hàng", href: "#testimonials" },
    { name: "Liên hệ", href: "#cta" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/90 backdrop-blur-lg shadow-[0_4px_20px_-2px_rgba(0,0,0,0.08)] border-b border-border/50 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center group">
            <img
              src="https://topid.vn/assets/logodone-Ct7o_WP3.png"
              alt="TopID Logo"
              className="h-9 w-auto object-contain group-hover:scale-105 transition-transform duration-300"
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="https://topid.vn"
              target="_blank"
              rel="noreferrer"
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              Đăng nhập
            </a>
            <Button
              onClick={handleCTA}
              className="bg-primary hover:bg-primary/90 text-white shadow-[0_0_20px_0_rgba(249,115,22,0.30)] hover:shadow-[0_0_28px_0_rgba(249,115,22,0.5)] hover:-translate-y-0.5 transition-all duration-300 rounded-full px-6"
            >
              Dùng thử miễn phí
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden p-2 text-foreground"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-border shadow-xl overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4 flex flex-col">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-base font-medium text-foreground p-2 rounded-lg hover:bg-orange-50 hover:text-primary transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 border-t border-border flex flex-col gap-3">
                <Button variant="outline" className="w-full justify-center border-primary text-primary hover:bg-orange-50" onClick={handleCTA}>
                  Đăng nhập
                </Button>
                <Button
                  onClick={handleCTA}
                  className="w-full justify-center bg-primary hover:bg-primary/90 text-white rounded-full"
                >
                  Dùng thử miễn phí
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
