import { motion } from "framer-motion";
import { BedDouble, Maximize, Car } from "lucide-react";

import property1 from "@/assets/property-1.jpg";
import property2 from "@/assets/property-2.jpg";
import property3 from "@/assets/property-3.jpg";
import property4 from "@/assets/property-4.jpg";
import property5 from "@/assets/property-5.jpg";
import property6 from "@/assets/property-6.jpg";

const properties = [
  { name: "Mansão em Jurerê Internacional", price: "R$ 12.500.000", image: property1, beds: 5, area: 800, parking: 4 },
  { name: "Cobertura Duplex no Leblon", price: "R$ 18.900.000", image: property2, beds: 4, area: 520, parking: 3 },
  { name: "Villa Contemporânea nos Jardins", price: "R$ 9.800.000", image: property3, beds: 6, area: 650, parking: 5 },
  { name: "Penthouse na Barra da Tijuca", price: "R$ 15.200.000", image: property4, beds: 4, area: 450, parking: 3 },
  { name: "Residência em Alphaville", price: "R$ 7.500.000", image: property5, beds: 5, area: 720, parking: 4 },
  { name: "Casa de Praia em Trancoso", price: "R$ 11.000.000", image: property6, beds: 4, area: 580, parking: 2 },
];

const FeaturedProperties = () => {
  return (
    <section className="pt-32 pb-20 bg-light-gray">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-sans text-sm tracking-[0.3em] uppercase mb-4">
            Portfólio Exclusivo
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground font-medium">
            Destaques da Coleção
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((property, index) => (
            <motion.div
              key={property.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="aspect-[4/3] overflow-hidden mb-5">
                <img
                  src={property.image}
                  alt={property.name}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="space-y-2">
                <h3 className="font-serif text-xl text-foreground group-hover:text-primary transition-colors">
                  {property.name}
                </h3>
                <p className="font-sans text-2xl font-semibold text-primary">
                  {property.price}
                </p>
                <div className="flex items-center gap-6 pt-2 text-muted-foreground">
                  <span className="flex items-center gap-1.5 text-sm font-sans">
                    <BedDouble size={16} strokeWidth={1.5} /> {property.beds} Suítes
                  </span>
                  <span className="flex items-center gap-1.5 text-sm font-sans">
                    <Maximize size={16} strokeWidth={1.5} /> {property.area}m²
                  </span>
                  <span className="flex items-center gap-1.5 text-sm font-sans">
                    <Car size={16} strokeWidth={1.5} /> {property.parking} Vagas
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProperties;
