import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";

const Newsletter = () => {
  const [email, setEmail] = useState("");

  return (
    <section className="py-24 bg-navy">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl mx-auto text-center space-y-8"
        >
          <p className="text-primary font-sans text-sm tracking-[0.3em] uppercase">
            Exclusividade
          </p>
          <h2 className="font-serif text-3xl md:text-4xl text-navy-foreground font-medium">
            Receba oportunidades exclusivas antes do mercado.
          </h2>
          <p className="font-sans text-navy-foreground/60 text-lg">
            Cadastre-se para receber curadoria de imóveis selecionados
            diretamente no seu e-mail.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
            <Input
              type="email"
              placeholder="Seu melhor e-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="rounded-none h-12 bg-navy-foreground/10 border-navy-foreground/20 text-navy-foreground placeholder:text-navy-foreground/40 focus-visible:ring-primary"
            />
            <Button
              onClick={() => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="rounded-none h-12 bg-primary text-primary-foreground hover:bg-primary/90 font-sans text-sm tracking-widest uppercase font-semibold px-8 whitespace-nowrap"
            >
              Inscrever-se
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Newsletter;
