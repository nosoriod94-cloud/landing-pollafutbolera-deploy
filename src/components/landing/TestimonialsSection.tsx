import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const testimonials = [
  {
    quote: "Mi mamá nunca había usado algo así y ahora es la que más molesta preguntando cuándo cierra la próxima fecha. ¡Está en primer lugar!",
    name: "Carolina M.",
    city: "Cali",
  },
  {
    quote: "Los primos no se hablaban desde diciembre. Ahora tienen un grupo de WhatsApp solo para picarse por los pronósticos. Esto nos unió de nuevo.",
    name: "Andrés R.",
    city: "Bogotá",
  },
  {
    quote: "Yo siempre organizaba la polla en un cuaderno. Esto me quitó todo el trabajo y quedó mucho más bonito. Mi familia quedó impresionada.",
    name: "Don Jorge P.",
    city: "Medellín",
  },
];

const TestimonialsSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="py-20 md:py-28 bg-background">
      <div ref={ref} className={`container mx-auto px-6 section-fade ${isVisible ? "visible" : ""}`}>
        <h2 className="font-display text-4xl md:text-5xl text-center mb-16">
          <span className="text-foreground">Lo que dicen </span>
          <span className="text-gradient-gold">las familias que ya están jugando</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="glass-card rounded-xl p-8 relative"
            >
              {/* Large quote mark */}
              <span className="absolute top-4 left-6 text-6xl text-accent/20 font-serif leading-none select-none">"</span>
              <p className="text-foreground/85 text-sm leading-relaxed mb-6 mt-8 relative z-10">
                {t.quote}
              </p>
              <div className="border-t border-border/30 pt-4">
                <p className="text-foreground font-medium text-sm">{t.name}</p>
                <p className="text-foreground/50 text-xs italic">{t.city}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
