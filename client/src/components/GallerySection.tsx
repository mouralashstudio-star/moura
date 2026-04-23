import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useSiteContent } from "@/hooks/useSiteContent";

export default function GallerySection() {
  const c = useSiteContent();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <section id="galeria" className="bg-secondary py-20 sm:py-28" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-xs tracking-[0.3em] uppercase text-[#B76E79] mb-3 block">
            Nossos resultados
          </span>
          <h2
            className="text-4xl sm:text-5xl text-foreground"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Olhares que já <em className="text-[#B76E79]">brilharam</em> aqui
          </h2>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 auto-rows-[200px] sm:auto-rows-[260px]"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1 } },
          }}
        >
          {c.gallery.map((image, index) => (
            <motion.div
              key={index}
              className={`group relative overflow-hidden rounded-xl ${image.span ?? ""}`}
              variants={{
                hidden: { opacity: 0, scale: 0.95 },
                visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
              }}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-4">
                <span
                  className="text-white text-sm font-light tracking-wide italic"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  {image.alt}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
