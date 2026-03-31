const HeroSection = () => {
  const flags = ["🇨🇴", "🇧🇷", "🇦🇷", "🇲🇽", "🇺🇾", "🇪🇨"];

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero">
      {/* Floating flags */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {flags.map((flag, i) => (
          <span
            key={i}
            className={`absolute text-4xl md:text-5xl opacity-[0.08] select-none ${
              i % 3 === 0 ? "animate-float" : i % 3 === 1 ? "animate-float-delayed" : "animate-float-slow"
            }`}
            style={{
              left: `${10 + i * 15}%`,
              top: `${15 + (i % 3) * 25}%`,
            }}
          >
            {flag}
          </span>
        ))}
      </div>

      {/* Sparkles */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {Array.from({ length: 12 }).map((_, i) => (
          <span
            key={i}
            className="sparkle"
            style={{
              left: `${Math.random() * 90 + 5}%`,
              top: `${Math.random() * 90 + 5}%`,
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${2 + Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 container mx-auto px-6 text-center max-w-4xl">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sm text-foreground/80 mb-8">
          <span>⚽</span>
          <span>Mundial FIFA 2026 · USA · México · Canadá</span>
        </div>

        {/* Headline */}
        <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.95] tracking-tight mb-6">
          <span className="text-foreground">Este Mundial, la polla</span>
          <br />
          <span className="text-gradient-gold">la organiza la familia</span>
        </h1>

        {/* Sub-headline */}
        <p className="text-lg md:text-xl text-foreground/70 max-w-2xl mx-auto mb-10 font-body">
          La plataforma más fácil para organizar la polla de tu grupo para el Mundial 2026
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => scrollTo("registro")}
            className="w-full sm:w-auto px-8 py-4 rounded-lg bg-gradient-cta-gold text-primary-foreground font-display text-xl tracking-wide 
                       hover:opacity-90 transition-all hover:scale-105 shadow-lg shadow-primary/30"
          >
            Quiero organizar mi polla
          </button>
          <button
            onClick={() => scrollTo("como-funciona")}
            className="w-full sm:w-auto px-8 py-4 rounded-lg glass-card text-foreground font-display text-xl tracking-wide
                       hover:bg-secondary/60 transition-all"
          >
            ¿Cómo funciona?
          </button>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default HeroSection;
