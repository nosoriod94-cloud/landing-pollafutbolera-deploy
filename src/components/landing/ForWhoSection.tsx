import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const audiences = [
  {
    emoji: "🏠",
    title: "La familia",
    text: "De los que viven el fútbol en serio desde el primer partido hasta la final.",
  },
  {
    emoji: "💼",
    title: "El trabajo",
    text: "El único tema que une al equipo más allá de los reportes del lunes.",
  },
  {
    emoji: "🍺",
    title: "Los amigos",
    text: "Los del grupo que ya tiene nombre y lleva años activo solo para el Mundial.",
  },
  {
    emoji: "🌎",
    title: "El grupo internacional",
    text: "Familia y amigos en distintos países que quieren vivir el torneo juntos.",
  },
];

const ForWhoSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="py-20 md:py-28 bg-background-alt">
      <div ref={ref} className={`container mx-auto px-6 section-fade ${isVisible ? "visible" : ""}`}>
        <h2 className="font-display text-4xl md:text-[clamp(32px,5vw,56px)] text-center mb-16 uppercase">
          <span className="text-foreground">¿Cuál es </span>
          <span className="text-gradient-green-blue">tu grupo?</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {audiences.map((a, i) => (
            <div
              key={i}
              className="dark-card dark-card-hover p-8 text-center"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <span className="text-5xl mb-4 block">{a.emoji}</span>
              <h3 className="font-display text-xl text-foreground mb-3 uppercase">{a.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed font-body">{a.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ForWhoSection;
