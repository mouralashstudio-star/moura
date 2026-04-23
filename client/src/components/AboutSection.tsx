import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useSiteContent } from "@/hooks/useSiteContent";

const AboutSection = () => {
  const c = useSiteContent();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.3, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section id="sobre" className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary text-foreground">
      <motion.div
        ref={ref}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={containerVariants}
        className="container mx-auto grid grid-cols-1 md:grid-cols-5 gap-12 items-center"
      >
        <motion.div className="md:col-span-3 relative" variants={itemVariants}>
          <img
            src={c.about.image}
            alt="Ambiente do Moura Lash Studio"
            className="w-full h-auto object-cover rounded-[2rem_0.5rem_2rem_0.5rem] shadow-lg"
          />
          <div className="absolute -bottom-6 -right-6 bg-[#B76E79] text-white px-6 py-4 rounded-2xl shadow-xl hidden sm:block">
            <p className="text-3xl font-semibold" style={{ fontFamily: "var(--font-serif)" }}>
              {c.about.stat}
            </p>
            <p className="text-xs tracking-wider uppercase">{c.about.statLabel}</p>
          </div>
        </motion.div>
        <motion.div className="md:col-span-2" variants={itemVariants}>
          <span className="text-xs tracking-[0.3em] uppercase text-[#B76E79] mb-3 block">
            Sobre nós
          </span>
          <h2
            className="text-4xl md:text-5xl mb-6 font-serif leading-tight"
            style={{ fontFamily: "var(--font-serif)" }}
            dangerouslySetInnerHTML={{ __html: c.about.headline }}
          />
          <p className="font-sans font-light text-lg leading-relaxed text-foreground/80">
            {c.about.paragraph1}
          </p>
          <p className="font-sans font-light text-base leading-relaxed text-foreground/70 mt-4">
            {c.about.paragraph2}
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default AboutSection;
