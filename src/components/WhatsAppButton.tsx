import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { useScrollPosition } from "@/hooks/useScrollPosition";

const WhatsAppButton = () => {
  // Show button when scrolled past 800px (near bottom)
  const isVisible = useScrollPosition(800);

  const whatsappNumber = "5548999999999"; // Substitua pelo número real
  const message = "Olá! Estou interessado em conhecer imóveis de alto padrão.";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Falar com consultor via WhatsApp"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-6 right-6 z-50 group"
        >
          {/* Glow effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-yellow-500 to-primary rounded-full blur-lg opacity-60 group-hover:opacity-80 animate-pulse transition-opacity" />

          {/* Button */}
          <div className="relative flex items-center justify-center w-16 h-16 md:w-18 md:h-18 bg-gradient-to-br from-primary via-yellow-500 to-primary rounded-full shadow-2xl transform transition-all duration-300 group-hover:shadow-primary/50">
            <MessageCircle
              size={28}
              className="text-primary-foreground drop-shadow-lg"
              strokeWidth={2.5}
            />

            {/* Pulse ring */}
            <span className="absolute inset-0 rounded-full bg-primary/30 animate-ping" />
          </div>

          {/* Tooltip */}
          <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 px-4 py-2 bg-foreground text-background text-sm font-sans font-semibold rounded-md shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
            Fale com um Consultor
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  );
};

export default WhatsAppButton;
