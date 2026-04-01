const FooterSection = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="py-12 bg-background border-t border-border/20 safe-area-bottom">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h3 className="font-display text-2xl text-gradient-green-blue">Polla Futbolera</h3>
            <p className="text-muted-foreground text-sm mt-1 font-body italic">
              Hecho con pasión por el fútbol y los que lo viven en familia.
            </p>
          </div>

          <nav className="flex items-center gap-6 text-sm font-body">
            <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="text-muted-foreground hover:text-foreground transition">
              Inicio
            </button>
            <button onClick={() => scrollTo("como-funciona")} className="text-muted-foreground hover:text-foreground transition">
              Cómo funciona
            </button>
            <a
              href="mailto:hola@pollafutbolera.online"
              className="text-muted-foreground hover:text-foreground transition"
            >
              Contacto
            </a>
          </nav>
        </div>

        <div className="mt-8 pt-6 border-t border-border/10 flex flex-col md:flex-row items-center justify-between gap-4 text-muted-foreground/60 text-xs font-body">
          <p>© 2026 Polla Futbolera</p>
          <p>hola@pollafutbolera.online</p>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
