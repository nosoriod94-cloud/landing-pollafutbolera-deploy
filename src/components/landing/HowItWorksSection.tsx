import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const steps = [
  {
    number: "01",
    emoji: "🔑",
    title: "Compra tu licencia",
    text: "Haces un solo pago y recibes acceso completo a la plataforma para tu grupo. Sin sorpresas, sin costos adicionales.",
  },
  {
    number: "02",
    emoji: "🔗",
    title: "Invita a tu grupo",
    text: "Compartes un enlace por WhatsApp y tu familia o amigos se registran en segundos. Tú eres el admin, ellos solo juegan.",
  },
  {
    number: "03",
    emoji: "🏆",
    title: "Disfruten el Mundial juntos",
    text: "Cada quien llena sus pronósticos antes de cada fase. La app calcula puntos, actualiza la tabla, y la competencia se enciende.",
  },
];

const HowItWorksSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="como-funciona" className="py-20 md:py-28 bg-background">
      <div ref={ref} className={`container mx-auto px-6 section-fade ${isVisible ? "visible" : ""}`}>
        <h2 className="font-display text-4xl md:text-5xl text-center mb-16">
          <span className="text-gradient-gold">Así de fácil</span>{" "}
          <span className="text-foreground">es armar tu polla</span>
        </h2>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connector line desktop */}
            <div className="hidden md:block absolute top-16 left-[15%] right-[15%] h-[2px] bg-gradient-to-r from-primary via-accent to-primary opacity-30" />

            {steps.map((step, i) => (
              <div
                key={i}
                className="relative text-center"
                style={{ transitionDelay: `${i * 200}ms` }}
              >
                {/* Step number circle */}
                <div className="w-16 h-16 rounded-full bg-gradient-cta-gold mx-auto mb-6 flex items-center justify-center relative z-10">
                  <span className="font-display text-2xl text-primary-foreground">{step.number}</span>
                </div>
                <span className="text-3xl mb-3 block">{step.emoji}</span>
                <h3 className="font-display text-2xl text-foreground mb-3">{step.title}</h3>
                <p className="text-foreground/60 text-sm leading-relaxed">{step.text}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="text-center text-foreground/50 text-sm mt-16 max-w-xl mx-auto">
          La plataforma funciona durante todo el Mundial 2026 (junio-julio). Después del torneo, el acceso se cierra. Es una experiencia limitada para un evento único.
        </p>
      </div>
    </section>
  );
};

export default HowItWorksSection;
