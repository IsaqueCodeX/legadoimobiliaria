import { motion } from "framer-motion";
import { Shield, Globe, Key } from "lucide-react";

const ConciergeSection = () => {
  return (
    <section id="concierge" className="py-24 bg-light-gray">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
              <p className="text-primary font-sans text-sm tracking-[0.3em] uppercase mb-4">
                Concierge Imobiliário
              </p>
              <h2 className="font-serif text-3xl md:text-5xl text-foreground font-medium leading-tight">
                Mais que uma imobiliária, uma consultoria de estilo de vida.
              </h2>
            </div>
            <p className="font-sans text-muted-foreground text-lg leading-relaxed">
              Acesso exclusivo a imóveis "off-market" e atendimento discreto
              para clientes que valorizam privacidade. Nossa equipe de
              consultores oferece uma experiência personalizada, do primeiro
              contato à entrega das chaves.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
              <div className="space-y-2">
                <Shield size={28} strokeWidth={1.2} className="text-primary" />
                <h4 className="font-sans font-semibold text-foreground text-sm uppercase tracking-wider">
                  Discrição Total
                </h4>
                <p className="font-sans text-sm text-muted-foreground">
                  Sigilo absoluto em cada negociação.
                </p>
              </div>
              <div className="space-y-2">
                <Globe size={28} strokeWidth={1.2} className="text-primary" />
                <h4 className="font-sans font-semibold text-foreground text-sm uppercase tracking-wider">
                  Rede Global
                </h4>
                <p className="font-sans text-sm text-muted-foreground">
                  Conexões em mais de 30 países.
                </p>
              </div>
              <div className="space-y-2">
                <Key size={28} strokeWidth={1.2} className="text-primary" />
                <h4 className="font-sans font-semibold text-foreground text-sm uppercase tracking-wider">
                  Acesso VIP
                </h4>
                <p className="font-sans text-sm text-muted-foreground">
                  Imóveis exclusivos antes do mercado.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[3/4] overflow-hidden">
              <img
                src="/consultant.jpg"
                srcSet="/consultant.jpg 800w"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                alt="Consultor imobiliário especializado em propriedades de luxo atendendo cliente com discrição e profissionalismo"
                className="w-full h-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
            {/* Gold accent line */}
            <div className="absolute -bottom-4 -left-4 w-24 h-24 border-l-2 border-b-2 border-primary" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ConciergeSection;
