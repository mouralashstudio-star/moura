import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useSiteContent } from "@/hooks/useSiteContent";

export default function HeroSection() {
  const c = useSiteContent();
  return (
    <section
      id="inicio"
      className="relative flex items-center justify-center min-h-screen w-full bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url('${c.brand.heroImage}')` }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />

      <div className="relative z-10 flex flex-col items-center text-center text-white px-4 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="mb-6"
        >
          <div className="w-20 h-[1px] bg-[#B76E79] mx-auto mb-6" />
          <span className="text-sm tracking-[0.3em] uppercase text-white/70">
            {c.brand.name}
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" as const }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white leading-[1.05]"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          {c.brand.heroTitleA}
          <br />
          <em className="text-[#B76E79]">{c.brand.heroTitleB}</em>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" as const }}
          className="mt-6 text-lg md:text-xl text-white/80 font-light max-w-xl italic"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          {c.brand.heroSubtitle}
        </motion.p>

        <motion.a
          href={`https://wa.me/${c.contact.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" as const }}
          className="mt-10 inline-flex items-center gap-2 bg-[#B76E79] text-white px-10 py-4 rounded-full text-lg font-medium hover:bg-[#a35e68] transition-all hover:scale-[1.03] shadow-lg shadow-[#B76E79]/40"
        >
          {c.brand.heroCta}
          <ArrowRight className="w-5 h-5" />
        </motion.a>

        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 1 }}
          className="mt-6 text-xs tracking-[0.25em] uppercase text-white/50"
        >
          {c.brand.heroLocation}
        </motion.span>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2"
        >
          <div className="w-1 h-2 bg-white/50 rounded-full" />
        </motion.div>
      </div>
    </section>
  );
}
