import { motion } from "framer-motion";

export default function SocialProof() {
  const partners = [
    "VUS English",
    "Apollo",
    "Mathnasium",
    "California Fitness",
    "IELTS Fighter",
    "Apax Leaders"
  ];

  return (
    <section className="py-10 bg-white border-y border-border/50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-semibold text-muted-foreground mb-8 uppercase tracking-wider">
          Được tin dùng bởi hơn 10,000+ trung tâm toàn quốc
        </p>
        
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
          {partners.map((partner, i) => (
            <motion.div
              key={partner}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-xl md:text-2xl font-display font-bold text-slate-800"
            >
              {partner}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
