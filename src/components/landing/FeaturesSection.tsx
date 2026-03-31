import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const features = [
  { emoji: "🌍", title: "48 equipos, 104 partidos", text: "Todos los partidos del Mundial listos. Solo tus jugadores pronostican." },
  { emoji: "⚙️", title: "Panel de administrador", text: "Tú controlas todo: resultados, fechas límite, puntos. Sin complicaciones." },
  { emoji: "📊", title: "Tabla de posiciones en vivo", text: "Ranking actualizado automáticamente después de cada partido. La competencia se pone buena." },
  { emoji: "📱", title: "Funciona en celular y computador", text: "Diseñada mobile-first. Tu familia la usa desde donde esté." },
  { emoji: "👥", title: "Hasta 50 participantes", text: "Espacio para toda la familia, los amigos del barrio, o los compañeros de oficina." },
  { emoji: "👁️", title: "Pronósticos transparentes", text: "Después de cada fecha límite, todos pueden ver lo que pronosticó cada quien. Sin trampas." },
];

const FeaturesSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="py-20 md:py-28 bg-background-alt">
      <div ref={ref} className={`container mx-auto px-6 section-fade ${isVisible ? "visible" : ""}`}>
        <h2 className="font-display text-4xl md:text-5xl text-center mb-16">
          <span className="text-foreground">Todo esto incluye tu </span>
          <span className="text-gradient-gold">Polla Mundialista</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {features.map((f, i) => (
            <div
              key={i}
              className="glass-card glass-card-hover rounded-xl p-6"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <span className="text-3xl mb-3 block">{f.emoji}</span>
              <h3 className="font-display text-xl text-foreground mb-2">{f.title}</h3>
              <p className="text-foreground/60 text-sm leading-relaxed">{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
