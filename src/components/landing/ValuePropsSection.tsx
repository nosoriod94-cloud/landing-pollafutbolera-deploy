import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const ValuePropsSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="py-20 md:py-28 bg-background-alt">
      <div ref={ref} className={`container mx-auto px-6 section-fade ${isVisible ? "visible" : ""}`}>
        <h2 className="font-display text-4xl md:text-[clamp(32px,5vw,56px)] text-center mb-8 uppercase">
          <span className="text-foreground">Cada cuatro años </span>
          <span className="text-gradient-green-blue">pasa lo mismo</span>
        </h2>

        <div className="max-w-3xl mx-auto text-center mb-12">
          <p className="text-muted-foreground text-lg md:text-xl leading-relaxed font-body">
            El grupo de WhatsApp explota. Todo el mundo tiene su opinión. Alguien dice "¿hacemos una polla?" y ahí empieza el caos — hojas de Excel, grupos de Telegram, resultados que nadie actualiza, discusiones de quién ganó qué.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          {/* Before / After */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Before */}
            <div className="dark-card rounded-xl p-8 border-destructive/20">
              <h3 className="font-display text-2xl text-destructive mb-4">Antes</h3>
              <ul className="space-y-3 text-muted-foreground text-sm font-body">
                <li className="flex items-start gap-2"><span>❌</span> Hojas de Excel que nadie entiende</li>
                <li className="flex items-start gap-2"><span>❌</span> "¿Quién lleva los puntos?"</li>
                <li className="flex items-start gap-2"><span>❌</span> Mensajes perdidos en el chat</li>
                <li className="flex items-start gap-2"><span>❌</span> Discusiones por los resultados</li>
              </ul>
            </div>

            {/* After */}
            <div className="dark-card rounded-xl p-8 border-primary/30 shadow-[0_0_20px_hsla(142,70%,45%,0.06)]">
              <h3 className="font-display text-2xl text-primary mb-4">Con Polla Futbolera</h3>
              <ul className="space-y-3 text-muted-foreground text-sm font-body">
                <li className="flex items-start gap-2"><span className="text-primary">✓</span> Todo automático y organizado</li>
                <li className="flex items-start gap-2"><span className="text-primary">✓</span> Tabla de posiciones en tiempo real</li>
                <li className="flex items-start gap-2"><span className="text-primary">✓</span> Un código y todos se unen</li>
                <li className="flex items-start gap-2"><span className="text-primary">✓</span> Transparencia total, sin trampas</li>
              </ul>
            </div>
          </div>
        </div>

        <p className="text-center text-2xl md:text-3xl font-display text-foreground mt-16 uppercase">
          Este Mundial es <span className="text-gradient-green-blue">diferente.</span>
        </p>
      </div>
    </section>
  );
};

export default ValuePropsSection;
