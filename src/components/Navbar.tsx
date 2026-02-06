import { useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useScrollPosition } from "@/hooks/useScrollPosition";

const navLinks = [
  { label: "Comprar", href: "#destaques" },
  { label: "Alugar", href: "#categorias" },
  { label: "Lançamentos", href: "#destaques" },
  { label: "Vender Imóvel", href: "#concierge" },
];

const Navbar = () => {
  const scrolled = useScrollPosition(50);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-out ${scrolled
        ? "bg-background/70 backdrop-blur-2xl shadow-lg border-b border-primary/10"
        : "bg-gradient-to-b from-black/40 to-transparent"
        }`}
    >
      <div className="container mx-auto flex items-center justify-between py-5 px-6">
        <a href="#" aria-label="Legado Imobiliária - Página inicial" className="flex items-center">
          <img
            src="/logo.svg"
            alt="Legado Imobiliária Logo"
            className={`h-12 w-auto transition-all duration-500`}
          />
        </a>

        <nav aria-label="Menu principal" className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                const target = document.querySelector(link.href);
                if (target) {
                  const navbarHeight = 80;
                  const targetPosition = target.getBoundingClientRect().top + window.scrollY - navbarHeight;
                  window.scrollTo({ top: targetPosition, behavior: 'smooth' });
                }
              }}
              className={`text-sm font-medium tracking-widest uppercase transition-colors duration-500 hover:text-primary ${scrolled ? "text-foreground" : "text-background/90"
                }`}
            >
              {link.label}
            </a>
          ))}
          <Button
            variant="outline"
            onClick={() => {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            aria-label="Voltar ao início"
            className={`rounded-none tracking-wider text-xs uppercase font-semibold px-6 py-5 transition-all duration-500 ${scrolled
              ? "border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              : "border-primary text-primary bg-primary/10 hover:bg-primary hover:text-primary-foreground"
              }`}
          >
            Fale com um Consultor
          </Button>
        </nav>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={mobileOpen}
          className={`md:hidden transition-colors duration-500 ${scrolled ? "text-foreground" : "text-background"}`}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-background/95 backdrop-blur-xl border-b border-border"
        >
          <nav className="flex flex-col items-center gap-6 py-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  setMobileOpen(false);
                  setTimeout(() => {
                    const target = document.querySelector(link.href);
                    if (target) {
                      const navbarHeight = 80;
                      const targetPosition = target.getBoundingClientRect().top + window.scrollY - navbarHeight;
                      window.scrollTo({ top: targetPosition, behavior: 'smooth' });
                    }
                  }, 300);
                }}
                className="text-sm font-medium tracking-widest uppercase text-foreground hover:text-primary"
              >
                {link.label}
              </a>
            ))}
            <Button
              variant="outline"
              onClick={() => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
                setMenuOpen(false);
              }}
              className="rounded-none border-primary text-primary hover:bg-primary hover:text-primary-foreground tracking-wider text-xs uppercase font-semibold px-6 py-5"
            >
              Fale com um Consultor
            </Button>
          </nav>
        </motion.div>
      )}
    </motion.header>
  );
};

export default Navbar;
