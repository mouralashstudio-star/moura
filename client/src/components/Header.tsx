import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sparkles } from "lucide-react";
import { useSiteContent } from "@/hooks/useSiteContent";

const navLinks = [
  { name: "Início", href: "#inicio" },
  { name: "Sobre", href: "#sobre" },
  { name: "Serviços", href: "#servicos" },
  { name: "Galeria", href: "#galeria" },
  { name: "Depoimentos", href: "#depoimentos" },
  { name: "Contato", href: "#contato" },
];

export default function Header() {
  const c = useSiteContent();
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const smoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    if (href === "#inicio") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-white/95 backdrop-blur-md shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="container">
        <div className="flex items-center justify-between h-20">
          <a
            href="#inicio"
            onClick={(e) => smoothScroll(e, "#inicio")}
            className="flex items-center gap-2"
          >
            <Sparkles
              className={`w-6 h-6 ${scrolled ? "text-[#B76E79]" : "text-[#B76E79] drop-shadow-lg"}`}
              strokeWidth={1.5}
            />
            <span
              className={`text-lg tracking-[0.18em] font-light transition-colors ${
                scrolled ? "text-[#1A1A1A]" : "text-white"
              }`}
              style={{ fontFamily: "var(--font-serif)" }}
            >
              MOURA
              <span className="text-[#B76E79] italic ml-1">lash</span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => smoothScroll(e, link.href)}
                className={`text-sm tracking-wide font-normal transition-colors hover:text-[#B76E79] ${
                  scrolled ? "text-[#1A1A1A]" : "text-white"
                }`}
              >
                {link.name}
              </a>
            ))}
            <a
              href={`https://wa.me/${c.contact.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#B76E79] text-white text-sm px-6 py-2.5 rounded-full hover:bg-[#a35e68] transition-colors"
            >
              Agendar
            </a>
          </nav>

          <button
            onClick={() => setIsMenuOpen(true)}
            className={`md:hidden ${scrolled ? "text-[#1A1A1A]" : "text-white"}`}
            aria-label="Abrir menu"
          >
            <Menu size={26} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.3, ease: "easeInOut" as const }}
            className="fixed inset-0 bg-white z-50 md:hidden"
          >
            <div className="flex justify-end p-6">
              <button onClick={() => setIsMenuOpen(false)} aria-label="Fechar menu">
                <X size={26} className="text-[#1A1A1A]" />
              </button>
            </div>
            <nav className="flex flex-col items-center justify-center h-[calc(100%-80px)] gap-8 -mt-10">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => smoothScroll(e, link.href)}
                  className="text-3xl text-[#1A1A1A] hover:text-[#B76E79] transition-colors"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  {link.name}
                </a>
              ))}
              <a
                href={`https://wa.me/${c.contact.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#B76E79] text-white px-10 py-3 rounded-full text-lg mt-4 hover:bg-[#a35e68] transition-colors"
              >
                Agendar Horário
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
