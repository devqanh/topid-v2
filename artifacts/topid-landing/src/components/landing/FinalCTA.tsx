import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Users, TrendingUp, Clock, ArrowRight } from "lucide-react";
import config from "@/config";

export default function FinalCTA() {
  const [form, setForm] = useState({ name: "", phone: "", center: "", size: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const webhookUrl = config.discordWebhookUrl;
    if (webhookUrl) {
      const sizeLabel: Record<string, string> = {
        "under50": "Dưới 50 học viên",
        "50-200": "50 – 200 học viên",
        "200-500": "200 – 500 học viên",
        "over500": "Trên 500 học viên",
      };
      try {
        await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            embeds: [{
              title: "🎯 Lead mới — TopID Landing Page",
              color: 0xf97316,
              fields: [
                { name: "👤 Họ và tên", value: form.name || "—", inline: true },
                { name: "📞 Số điện thoại", value: form.phone || "—", inline: true },
                { name: "🏫 Tên trung tâm", value: form.center || "—", inline: true },
                { name: "📊 Quy mô", value: sizeLabel[form.size] || "—", inline: true },
              ],
              timestamp: new Date().toISOString(),
              footer: { text: "topid.vn — Đăng ký tư vấn miễn phí" },
            }],
          }),
        });
      } catch (err) {
        console.error("Discord webhook error:", err);
      }
    }

    if (typeof window.fbq === "function") {
      window.fbq("track", "Lead");
    }

    setLoading(false);
    setSubmitted(true);
  };

  const perks = [
    { icon: CheckCircle2, text: "Tư vấn 1-1 với chuyên viên TopID" },
    { icon: CheckCircle2, text: "Setup hệ thống miễn phí, import dữ liệu Excel" },
    { icon: CheckCircle2, text: "Dùng thử đầy đủ tính năng trong 30 ngày" },
    { icon: CheckCircle2, text: "Hỗ trợ onboarding tận nơi (TP.HCM & Hà Nội)" },
  ];

  const stats = [
    { icon: Users, value: "300+", label: "Trung tâm tin dùng" },
    { icon: TrendingUp, value: "+25%", label: "Tăng doanh thu TB" },
    { icon: Clock, value: "< 24h", label: "Setup & đào tạo xong" },
  ];

  return (
    <section id="cta" className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Decorative orange glow */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-primary/20 blur-[120px] -translate-y-1/3 translate-x-1/4 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-primary/10 blur-[100px] translate-y-1/2 -translate-x-1/4 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left — Headline & trust signals */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-primary/20 border border-primary/30 text-primary text-xs font-bold px-3 py-1.5 rounded-full mb-6 uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              Dùng thử miễn phí 30 ngày
            </div>

            <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-3">
              Bắt đầu vận hành{" "}
              <span className="text-primary">chuyên nghiệp hơn</span>{" "}
              ngay hôm nay
            </h2>
            <p className="text-sm text-slate-400 mb-6">
              Với phần mềm quản lý trung tâm TopID
            </p>

            <p className="text-lg text-slate-300 mb-8 leading-relaxed">
              Để lại thông tin — chuyên viên TopID sẽ liên hệ trong <strong className="text-white">vòng 2 giờ</strong> để tư vấn và hỗ trợ setup hệ thống hoàn toàn miễn phí.
            </p>

            <ul className="space-y-3 mb-10">
              {perks.map((p, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-300 text-sm">
                  <p.icon className="w-4 h-4 text-primary shrink-0" />
                  {p.text}
                </li>
              ))}
            </ul>

            <div className="grid grid-cols-3 gap-4">
              {stats.map((s, i) => (
                <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-4 text-center backdrop-blur-sm">
                  <s.icon className="w-5 h-5 text-primary mx-auto mb-1" />
                  <div className="text-xl font-extrabold text-white">{s.value}</div>
                  <div className="text-xs text-slate-400 mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right — Lead form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="bg-white rounded-2xl shadow-2xl shadow-black/30 overflow-hidden">
              {/* Form header */}
              <div className="bg-primary px-8 py-6">
                <h3 className="text-white font-extrabold text-xl">Đăng ký tư vấn miễn phí</h3>
                <p className="text-orange-100 text-sm mt-1">Chuyên viên liên hệ trong vòng 2 giờ làm việc</p>
              </div>

              <div className="px-8 py-8">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-8"
                  >
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="w-8 h-8 text-green-500" />
                    </div>
                    <h4 className="text-xl font-bold text-foreground mb-2">Đã nhận thông tin!</h4>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      Chuyên viên TopID sẽ liên hệ với <strong>{form.name || "bạn"}</strong> qua số <strong>{form.phone}</strong> trong vòng 2 giờ để hỗ trợ setup miễn phí.
                    </p>
                    <div className="mt-6 p-4 bg-orange-50 rounded-xl border border-orange-100 text-sm text-orange-700">
                      Trong lúc chờ, bạn có thể xem thêm tính năng tại{" "}
                      <a href="https://topid.vn" target="_blank" rel="noreferrer" className="font-bold underline">topid.vn</a>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="text-sm font-semibold text-foreground block mb-1.5">
                        Họ và tên <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Nguyễn Văn A"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all placeholder:text-slate-400"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-foreground block mb-1.5">
                        Số điện thoại <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="09xx xxx xxx"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all placeholder:text-slate-400"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-foreground block mb-1.5">
                        Tên trung tâm
                      </label>
                      <input
                        type="text"
                        placeholder="Trung tâm Tiếng Anh ABC"
                        value={form.center}
                        onChange={(e) => setForm({ ...form, center: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all placeholder:text-slate-400"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-foreground block mb-1.5">
                        Quy mô trung tâm
                      </label>
                      <select
                        value={form.size}
                        onChange={(e) => setForm({ ...form, size: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all text-slate-600 bg-white"
                      >
                        <option value="">-- Chọn quy mô --</option>
                        <option value="under50">Dưới 50 học viên</option>
                        <option value="50-200">50 – 200 học viên</option>
                        <option value="200-500">200 – 500 học viên</option>
                        <option value="over500">Trên 500 học viên</option>
                      </select>
                    </div>

                    <Button
                      type="submit"
                      disabled={loading}
                      className="w-full h-12 text-base font-bold bg-primary hover:bg-primary/90 text-white rounded-xl shadow-lg shadow-orange-200 hover:-translate-y-0.5 transition-all duration-300 mt-2"
                    >
                      {loading ? (
                        <span className="flex items-center gap-2">
                          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                          </svg>
                          Đang gửi...
                        </span>
                      ) : (
                        <span className="flex items-center gap-2">
                          Nhận tư vấn miễn phí ngay
                          <ArrowRight className="w-4 h-4" />
                        </span>
                      )}
                    </Button>

                    <p className="text-xs text-center text-slate-400 pt-1">
                      Thông tin của bạn được bảo mật tuyệt đối. Chúng tôi không spam.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
