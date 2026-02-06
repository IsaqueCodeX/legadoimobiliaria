const Footer = () => {
  return (
    <footer className="py-12 bg-foreground">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center">
            <img src="/logo.svg" alt="Legado Imobiliária Logo" className="h-10 w-auto" />
          </div>
          <div className="flex items-center gap-8 text-sm font-sans text-background/50">
            <a href="#" className="hover:text-primary transition-colors">Política de Privacidade</a>
            <a href="#" className="hover:text-primary transition-colors">Termos de Uso</a>
            <span>CRECI: 00000-J</span>
          </div>
          <p className="text-xs font-sans text-background/30">
            © 2026 Legado Imobiliária. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
