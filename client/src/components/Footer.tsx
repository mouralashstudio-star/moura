import { Instagram, Sparkles, MessageCircle } from "lucide-react";
import { useSiteContent } from "@/hooks/useSiteContent";

export default function Footer() {
  const c = useSiteContent();
  return (
    <footer className="bg-[#1A1A1A] text-white/60 py-10 border-t border-white/5">
      <div className="container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#B76E79]" strokeWidth={1.5} />
            <span
              className="text-white/80 text-sm tracking-[0.18em]"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              MOURA
              <span className="text-[#B76E79] italic ml-1">lash</span>
              <span className="ml-1">STUDIO</span>
            </span>
          </div>
          <p className="text-xs text-center text-white/40">
            &copy; {new Date().getFullYear()} {c.brand.name}. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-3">
            <a
              href={`https://instagram.com/${c.contact.instagram}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-white/40 hover:text-[#B76E79] transition-colors"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href={`https://wa.me/${c.contact.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="text-white/40 hover:text-[#B76E79] transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
