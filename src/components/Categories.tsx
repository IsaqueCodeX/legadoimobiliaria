import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

import catBeiramar from "@/assets/category-beiramar.jpg";
import catCoberturas from "@/assets/category-coberturas.jpg";
import catCondominios from "@/assets/category-condominios.jpg";

const categories = [
  { title: "Beira-Mar", subtitle: "Onde o luxo encontra o horizonte", image: catBeiramar },
  { title: "Coberturas", subtitle: "Viva acima de tudo", image: catCoberturas },
  { title: "Condomínios Fechados", subtitle: "Privacidade e exclusividade", image: catCondominios },
];

const CategoryCard = ({ category, index }: { category: typeof categories[0]; index: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, delay: index * 0.15 }}
      onClick={handleClick}
      className="relative aspect-[3/4] overflow-hidden cursor-pointer group"
    >
      <motion.img
        src={category.image}
        alt={category.title}
        className="absolute inset-0 w-full h-full object-cover"
        style={{ y }}
        loading="lazy"
      />
      <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors duration-500" />
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
        <h3 className="font-serif text-3xl md:text-4xl text-background font-medium mb-2">{category.title}</h3>
        <p className="font-sans text-sm text-background/80 tracking-widest uppercase">{category.subtitle}</p>
      </div>
    </motion.div>
  );
};

const Categories = () => {
  return (
    <section id="categorias" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-sans text-sm tracking-[0.3em] uppercase mb-4">Explore</p>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground font-medium">Categorias</h2>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((cat, i) => (
            <CategoryCard key={cat.title} category={cat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
