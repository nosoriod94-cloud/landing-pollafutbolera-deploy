import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const cards = [
  {
    emoji: "😤",
    title: "Se acabaron las hojas de Excel",
    text: "Nada de cuadernos, listas de WhatsApp ni discusiones sobre quién anotó qué. Todo queda registrado automáticamente.",
  },
  {
    emoji: "🥳",
    title: "Más tiempo para disfrutar",
    text: "Menos tiempo organizando, más tiempo riéndote con tu familia mientras ven a Colombia jugar.",
  },
  {
    emoji: "🔒",
    title: "Transparencia total",
    text: "Todos pueden ver los pronósticos de todos (después de cada fecha límite). Sin trampas, sin discusiones.",
  },
];

const ValuePropsSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="py-20 md:py-28 bg-background-alt">
      <div ref={ref} className={`container mx-auto px-6 section-fade ${isVisible ? "visible" : ""}`}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-16">
          {cards.map((card, i) => (
            <div
              key={i}
              className="glass-card glass-card-hover rounded-xl p-8 text-center"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <span className="text-5xl mb-4 block">{card.emoji}</span>
              <h3 className="font-display text-2xl text-gradient-gold mb-3">{card.title}</h3>
              <p className="text-foreground/70 text-sm leading-relaxed">{card.text}</p>
            </div>
          ))}
        </div>

        <p className="text-center text-xl md:text-2xl font-display text-foreground/90 max-w-3xl mx-auto leading-snug tracking-wide">
          "Porque el Mundial no se vive solo.{" "}
          <span className="text-gradient-gold">Se vive en familia, entre amigos, con los que siempre están.</span>"
        </p>
      </div>
    </section>
  );
};

export default ValuePropsSection;
