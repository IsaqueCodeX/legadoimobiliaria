import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

const SearchBar = () => {
    const handleSearch = () => {
        // Scroll suave para os imóveis
        const resultsSection = document.querySelector('#destaques');
        if (resultsSection) {
            const navbarHeight = 80;
            const targetPosition = resultsSection.getBoundingClientRect().top + window.scrollY - navbarHeight;
            window.scrollTo({ top: targetPosition, behavior: 'smooth' });
        }
    };

    return (
        <section className="relative z-30 -mt-16 md:-mt-20 mb-20 md:mb-28">
            <div className="container mx-auto px-4 md:px-6">
                <div className="bg-background rounded-sm shadow-2xl p-4 md:p-6 lg:p-8 max-w-5xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-3 md:gap-4">
                        <div className="space-y-2">
                            <label className="text-xs font-sans font-semibold tracking-widest uppercase text-muted-foreground">
                                Localização
                            </label>
                            <Select>
                                <SelectTrigger className="rounded-none border-border h-11 md:h-12 text-sm">
                                    <SelectValue placeholder="Todas as localizações" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="jurere">Jurerê Internacional</SelectItem>
                                    <SelectItem value="leblon">Leblon</SelectItem>
                                    <SelectItem value="jardins">Jardins - SP</SelectItem>
                                    <SelectItem value="barra">Barra da Tijuca</SelectItem>
                                    <SelectItem value="alphaville">Alphaville</SelectItem>
                                    <SelectItem value="trancoso">Trancoso</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-sans font-semibold tracking-widest uppercase text-muted-foreground">
                                Tipo
                            </label>
                            <Select>
                                <SelectTrigger className="rounded-none border-border h-11 md:h-12 text-sm">
                                    <SelectValue placeholder="Todos os tipos" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="casa">Casa / Mansão</SelectItem>
                                    <SelectItem value="apartamento">Apartamento / Penthouse</SelectItem>
                                    <SelectItem value="cobertura">Cobertura</SelectItem>
                                    <SelectItem value="terreno">Terreno</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-sans font-semibold tracking-widest uppercase text-muted-foreground">
                                Faixa de Preço
                            </label>
                            <Select>
                                <SelectTrigger className="rounded-none border-border h-11 md:h-12 text-sm">
                                    <SelectValue placeholder="Todas as faixas" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="2-5">R$ 2M - R$ 5M</SelectItem>
                                    <SelectItem value="5-10">R$ 5M - R$ 10M</SelectItem>
                                    <SelectItem value="10-20">R$ 10M - R$ 20M</SelectItem>
                                    <SelectItem value="20+">Acima de R$ 20M</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <Button
                            onClick={handleSearch}
                            className="rounded-none h-11 md:h-12 bg-primary text-primary-foreground hover:bg-primary/90 font-sans text-sm tracking-widest uppercase font-semibold mt-auto"
                        >
                            <Search size={16} className="mr-2" />
                            Buscar
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SearchBar;
