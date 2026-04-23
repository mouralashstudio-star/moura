import { Star, Quote } from "lucide-react";
import { motion } from "framer-motion";
import { useSiteContent } from "@/hooks/useSiteContent";

const TestimonialsSection = () => {
  const c = useSiteContent();

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.2 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="depoimentos" className="py-20 sm:py-28 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-[#FDF2F0]/40 to-white pointer-events-none" />
      <div className="container mx-auto px-4 relative">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-xs tracking-[0.3em] uppercase text-[#B76E79] mb-3 block">
            Elas sentiram. Elas voltaram.
          </span>
          <h2
            className="text-4xl sm:text-5xl text-foreground"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            O que elas <em className="text-[#B76E79]">dizem</em>
          </h2>
        </motion.div>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {c.testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              className="bg-white/50 backdrop-blur-sm p-8 rounded-lg shadow-lg text-center border border-rose-100"
              variants={itemVariants}
            >
              <Quote className="text-primary/30 w-16 h-16 mx-auto mb-4" strokeWidth={1} />
              <p className="font-sans text-lg text-foreground/80 italic mb-6 min-h-[100px]">
                "{testimonial.quote}"
              </p>
              <div className="flex items-center justify-center mb-4">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl"
                  style={{
                    backgroundColor: "oklch(0.62 0.08 15)",
                    fontFamily: "var(--font-serif)",
                  }}
                >
                  {testimonial.initials}
                </div>
              </div>
              <h3 className="font-serif text-xl text-foreground mb-2">{testimonial.name}</h3>
              <div className="flex justify-center">
                {[...Array(testimonial.stars)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
