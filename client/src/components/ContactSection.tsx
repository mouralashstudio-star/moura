import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Instagram, MessageCircle, Navigation, Mail } from "lucide-react";
import { useSiteContent } from "@/hooks/useSiteContent";

const ContactSection = () => {
  const c = useSiteContent();
  const fullAddress = `${c.contact.addressLine1} - ${c.contact.addressLine2}, ${c.contact.cep}`;
  const addressQuery = encodeURIComponent(fullAddress);
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${addressQuery}`;
  const googleMapsEmbed = `https://maps.google.com/maps?q=${addressQuery}&t=&z=16&ie=UTF8&iwloc=&output=embed`;
  const wazeUrl = `https://www.waze.com/ul?q=${addressQuery}&navigate=yes`;

  return (
    <section id="contato" className="bg-[#1A1A1A] text-white py-20 sm:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#B76E79]/5 via-transparent to-transparent pointer-events-none" />

      <div className="container relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-xs tracking-[0.3em] uppercase text-[#B76E79] mb-3 block">
            Vamos nos conhecer
          </span>
          <h2
            className="text-4xl md:text-5xl text-white"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Seu próximo <em className="text-[#B76E79]">olhar de impacto</em> começa aqui
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-7"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-[#B76E79]/20 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-[#B76E79]" />
              </div>
              <div>
                <h3 className="font-semibold text-lg text-white mb-1">Endereço</h3>
                <p className="text-white/70 text-sm leading-relaxed">
                  {c.contact.addressLine1}
                  <br />
                  {c.contact.addressLine2}
                  <br />
                  CEP {c.contact.cep}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-[#B76E79]/20 flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5 text-[#B76E79]" />
              </div>
              <div>
                <h3 className="font-semibold text-lg text-white mb-1">Telefone / WhatsApp</h3>
                <a
                  href={`tel:+${c.contact.whatsapp}`}
                  className="text-white/70 text-sm hover:text-[#B76E79] transition-colors"
                >
                  {c.contact.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-[#B76E79]/20 flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-[#B76E79]" />
              </div>
              <div>
                <h3 className="font-semibold text-lg text-white mb-1">Email</h3>
                <a
                  href={`mailto:${c.contact.email}`}
                  className="text-white/70 text-sm hover:text-[#B76E79] transition-colors break-all"
                >
                  {c.contact.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-[#B76E79]/20 flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5 text-[#B76E79]" />
              </div>
              <div>
                <h3 className="font-semibold text-lg text-white mb-2">Horários de Atendimento</h3>
                <div className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-white/70 text-sm">
                  {c.contact.scheduleDetailed.map((s, i) => {
                    const closed = /fechad/i.test(s.hours);
                    return (
                      <div key={i} className="contents">
                        <span className="font-medium">{s.day}</span>
                        <span className={closed ? "text-white/30 italic" : ""}>{s.hours}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 pt-2">
              <a
                href={`https://instagram.com/${c.contact.instagram}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-[#B76E79] hover:border-[#B76E79] transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href={`https://wa.me/${c.contact.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-[#B76E79] hover:border-[#B76E79] transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <a
              href={`https://wa.me/${c.contact.whatsapp}?text=Oi!%20Quero%20agendar%20um%20horário%20no%20Moura%20Lash%20Studio%20💄`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-full px-8 py-4 bg-[#B76E79] text-white font-semibold rounded-full text-lg hover:bg-[#a35e68] transition-all hover:scale-[1.02] shadow-lg shadow-[#B76E79]/20"
            >
              <MessageCircle className="w-5 h-5 mr-3" />
              Agende pelo WhatsApp
            </a>
            <a
              href={`https://instagram.com/${c.contact.instagram}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-full px-8 py-4 border-2 border-[#B76E79] text-[#B76E79] font-semibold rounded-full text-lg hover:bg-[#B76E79] hover:text-white transition-all hover:scale-[1.02]"
            >
              <Instagram className="w-5 h-5 mr-3" />
              Siga no Instagram
            </a>

            <div className="rounded-2xl overflow-hidden border border-white/10 shadow-lg shadow-black/40 mt-2">
              <iframe
                title="Localização Moura Lash Studio"
                src={googleMapsEmbed}
                width="100%"
                height="260"
                style={{
                  border: 0,
                  display: "block",
                  filter: "invert(0.9) hue-rotate(180deg) saturate(0.4)",
                }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-4 py-3 bg-white/5 border border-white/10 rounded-full text-sm text-white/80 hover:bg-[#B76E79] hover:border-[#B76E79] hover:text-white transition-all"
              >
                <Navigation className="w-4 h-4" />
                Google Maps
              </a>
              <a
                href={wazeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-4 py-3 bg-white/5 border border-white/10 rounded-full text-sm text-white/80 hover:bg-[#B76E79] hover:border-[#B76E79] hover:text-white transition-all"
              >
                <Navigation className="w-4 h-4" />
                Waze
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
