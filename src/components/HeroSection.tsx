import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import heroImage from "@/assets/hero-mansion.jpg";

const HeroSection = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.5], [0.3, 0.7]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);

  return (
    <section ref={ref} className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Parallax Background */}
      <motion.div className="absolute inset-0" style={{ y: imageY }}>
        <motion.img
          src={heroImage}
          alt="Mansão moderna ao entardecer com piscina iluminada"
          className="w-full h-[120%] object-cover"
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
        />
      </motion.div>
      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60"
        style={{ opacity: overlayOpacity }}
      />

      {/* Content with parallax */}
      <motion.div
        className="relative z-10 text-center max-w-4xl mx-auto px-6"
        style={{ y: textY, opacity: textOpacity }}
      >
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-primary font-sans text-sm tracking-[0.3em] uppercase mb-6"
        >
          Curadoria de Alto Padrão
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="font-serif text-4xl md:text-6xl lg:text-7xl font-medium text-background leading-tight mb-6"
        >
          Imóveis Exclusivos para Quem Exige o Extraordinário
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="text-background/80 font-sans text-lg md:text-xl font-light max-w-2xl mx-auto"
        >
          Curadoria de mansões, coberturas e refúgios de alto padrão nas
          localizações mais desejadas do Brasil.
        </motion.p>
      </motion.div>
    </section>
  );
};

export default HeroSection;
