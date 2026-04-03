const HeroSection = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero">
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 grid-pattern pointer-events-none" aria-hidden="true" />
      
      {/* Green glow */}
      <div className="absolute inset-0 green-glow pointer-events-none" aria-hidden="true" />

      {/* Floating footballs - subtle */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {["⚽", "⚽", "⚽"].map((ball, i) => (
          <span
            key={i}
            className={`absolute text-3xl md:text-4xl opacity-[0.06] select-none ${
              i === 0 ? "animate-float" : i === 1 ? "animate-float-delayed" : "animate-float-slow"
            }`}
            style={{
              left: `${15 + i * 30}%`,
              top: `${20 + (i % 3) * 20}%`,
            }}
          >
            {ball}
          </span>
        ))}
      </div>

      <div className="relative z-10 container mx-auto px-6 text-center max-w-4xl">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full badge-green text-sm font-medium mb-8">
          <span>⚽</span>
          <span>Mundial FIFA 2026 · USA · México · Canadá</span>
        </div>

        {/* Headline */}
        <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-[clamp(48px,8vw,96px)] leading-[0.95] tracking-tight mb-6 uppercase">
          <span className="text-foreground">El fútbol nos une como familia.</span>
          <br />
          <span className="text-gradient-green-blue">La polla nos dice quién sabe más.</span>
        </h1>

        {/* Sub-headline */}
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 font-body">
          Crea tu polla, invita a familia y amigos con un código, y que gane el que más sabe de fútbol. Así de simple.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => scrollTo("registro")}
            className="w-full sm:w-auto px-8 py-4 rounded-lg bg-gradient-cta-green text-primary-foreground font-bold text-base tracking-wide 
                       transition-all hover:scale-105 shadow-[0_0_40px_hsla(142,70%,45%,0.2)]"
          >
            Quiero crear mi polla futbolera
          </button>
          <button
            onClick={() => scrollTo("como-funciona")}
            className="w-full sm:w-auto px-8 py-4 rounded-lg border border-accent text-accent font-medium text-base tracking-wide
                       hover:bg-accent/[0.08] transition-all"
          >
            Ver cómo funciona
          </button>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default HeroSection;
