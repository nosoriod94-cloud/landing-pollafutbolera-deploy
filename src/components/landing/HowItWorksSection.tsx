import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const steps = [
  {
    number: "01",
    title: "Crea tu polla",
    text: "Dale nombre, configura las jornadas y los partidos. En 5 minutos está lista.",
  },
  {
    number: "02",
    title: "Comparte el código",
    text: "Un código de 8 letras. Lo mandas por WhatsApp y el grupo se une desde el cel.",
  },
  {
    number: "03",
    title: "Que empiece el Mundial",
    text: "Cada quien predice, la app lleva los puntos automáticamente. Tú solo disfrutas.",
  },
];

const HowItWorksSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="como-funciona" className="py-20 md:py-28 bg-background">
      <div ref={ref} className={`container mx-auto px-6 section-fade ${isVisible ? "visible" : ""}`}>
        <h2 className="font-display text-4xl md:text-[clamp(32px,5vw,56px)] text-center mb-4 uppercase">
          <span className="text-gradient-green-blue">Listo en 5 minutos.</span>{" "}
          <span className="text-foreground">En serio.</span>
        </h2>
        <p className="text-center text-muted-foreground font-body mb-16 max-w-xl mx-auto">
          Organizar la polla nunca fue tan fácil.
        </p>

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
                <div className="w-16 h-16 rounded-full bg-primary mx-auto mb-6 flex items-center justify-center relative z-10 shadow-[0_0_30px_hsla(142,70%,45%,0.25)]">
                  <span className="font-display text-2xl text-primary-foreground">{step.number}</span>
                </div>
                <h3 className="font-display text-2xl text-foreground mb-3 uppercase">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed font-body">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
