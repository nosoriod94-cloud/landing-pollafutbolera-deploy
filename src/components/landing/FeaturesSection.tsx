import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const features = [
  { emoji: "🎯", title: "Predicciones por partido", text: "Cada uno predice antes del pitazo inicial. Sin trampa." },
  { emoji: "📊", title: "Tabla de posiciones en tiempo real", text: "Todo el mundo sabe cómo va la competencia. Sin preguntar." },
  { emoji: "👁️", title: "Transparencia total", text: "Después del partido, todos ven las predicciones de todos." },
  { emoji: "🔗", title: "Código de invitación", text: "Un código. Tu grupo se une en segundos desde donde esté." },
  { emoji: "⚙️", title: "Panel de administrador", text: "El que organiza tiene el control. Sin dramas." },
];

const FeaturesSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="py-20 md:py-28 bg-background">
      <div ref={ref} className={`container mx-auto px-6 section-fade ${isVisible ? "visible" : ""}`}>
        <h2 className="font-display text-4xl md:text-[clamp(32px,5vw,56px)] text-center mb-16 uppercase">
          <span className="text-foreground">Todo lo que </span>
          <span className="text-gradient-green-blue">necesitas</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {features.map((f, i) => (
            <div
              key={i}
              className="dark-card dark-card-hover p-6"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <span className="text-3xl mb-3 block">{f.emoji}</span>
              <h3 className="font-display text-xl text-foreground mb-2 uppercase">{f.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed font-body">{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
