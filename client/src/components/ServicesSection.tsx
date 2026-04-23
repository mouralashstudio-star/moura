import React from "react";
import { motion } from "framer-motion";
import { useSiteContent } from "@/hooks/useSiteContent";

const ServicesSection: React.FC = () => {
  const c = useSiteContent();
  return (
    <section id="servicos" className="py-16 sm:py-24 bg-white text-foreground">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-xs tracking-[0.3em] uppercase text-[#B76E79] mb-3 block">
            Escolha o seu poder
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl" style={{ fontFamily: "var(--font-serif)" }}>
            Serviços que <em className="text-[#B76E79]">seduzem</em>
          </h2>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {c.services.map((service, index) => (
            <motion.div
              key={index}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-transparent hover:border-[#B76E79]/30 hover:shadow-xl transition-all duration-500"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -8 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="aspect-[4/3] overflow-hidden relative">
                <img
                  src={service.image}
                  alt={service.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-5">
                  <span
                    className="text-white italic text-sm"
                    style={{ fontFamily: "var(--font-serif)" }}
                  >
                    {service.tagline}
                  </span>
                </div>
              </div>
              <div className="p-6 text-center">
                <h3 className="text-2xl mb-2" style={{ fontFamily: "var(--font-serif)" }}>
                  {service.name}
                </h3>
                <p className="text-foreground/70 mb-4 font-sans font-light text-sm leading-relaxed min-h-[72px]">
                  {service.description}
                </p>
                <p
                  className="text-lg font-semibold text-[#B76E79]"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  {service.price}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12"
        >
          <a
            href={`https://wa.me/${c.contact.whatsapp}?text=Oi!%20Quero%20agendar%20um%20horário%20no%20Moura%20Lash%20Studio%20💄`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#B76E79] text-white px-10 py-4 rounded-full text-lg hover:bg-[#a35e68] transition-all hover:scale-[1.03] shadow-lg shadow-[#B76E79]/30"
          >
            Reserve seu horário
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
