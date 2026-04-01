import { useState } from "react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import confetti from "canvas-confetti";

const PricingSection = () => {
  const { ref, isVisible } = useScrollReveal();
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    whatsapp: "",
    ciudad: "",
    grupo_size: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // TODO: Save to database when Cloud is enabled
    await new Promise((r) => setTimeout(r, 800));

    setLoading(false);
    setSubmitted(true);

    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 },
      colors: ["#22C55E", "#08B4F8", "#E4E9F0"],
    });
    setTimeout(() => {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.5, x: 0.3 },
        colors: ["#22C55E", "#08B4F8"],
      });
    }, 300);
  };

  const shareWhatsApp = () => {
    const text = encodeURIComponent(
      "¡Me acabo de registrar en Polla Futbolera para el Mundial 2026! ⚽🏆 Pronto les comparto el código para que se unan."
    );
    window.open(`https://wa.me/?text=${text}`, "_blank");
  };

  return (
    <section id="registro" className="py-20 md:py-28 bg-background relative">
      {/* Green glow behind section */}
      <div className="absolute inset-0 green-glow pointer-events-none" aria-hidden="true" />

      <div ref={ref} className={`container mx-auto px-6 section-fade ${isVisible ? "visible" : ""} relative z-10`}>
        <h2 className="font-display text-4xl md:text-[clamp(32px,5vw,56px)] text-center mb-4 uppercase">
          <span className="text-foreground">El Mundial empieza pronto.</span>
          <br />
          <span className="text-gradient-green-blue">Tu grupo ya está esperando.</span>
        </h2>
        <p className="text-center text-muted-foreground font-body mb-16 max-w-xl mx-auto">
          Crea tu polla en 5 minutos. El que organiza siempre es el héroe del grupo.
        </p>

        <div className="max-w-lg mx-auto">
          {/* Form or success */}
          {!submitted ? (
            <form onSubmit={handleSubmit} className="dark-card rounded-2xl p-8 space-y-5">
              <h3 className="font-display text-2xl text-center text-foreground mb-2 uppercase">
                Regístrate y te avisamos cuando esté lista
              </h3>

              <div>
                <label className="block text-muted-foreground text-sm mb-1 font-body">Nombre completo *</label>
                <input
                  type="text"
                  name="nombre"
                  required
                  value={formData.nombre}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition font-body"
                  placeholder="Tu nombre"
                />
              </div>

              <div>
                <label className="block text-muted-foreground text-sm mb-1 font-body">Email *</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition font-body"
                  placeholder="tu@email.com"
                />
              </div>

              <div>
                <label className="block text-muted-foreground text-sm mb-1 font-body">WhatsApp *</label>
                <input
                  type="tel"
                  name="whatsapp"
                  required
                  value={formData.whatsapp}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition font-body"
                  placeholder="+57 3XX XXX XXXX"
                />
              </div>

              <div>
                <label className="block text-muted-foreground text-sm mb-1 font-body">Ciudad (opcional)</label>
                <input
                  type="text"
                  name="ciudad"
                  value={formData.ciudad}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition font-body"
                  placeholder="Tu ciudad"
                />
              </div>

              <div>
                <label className="block text-muted-foreground text-sm mb-1 font-body">¿Cuántas personas tendría tu grupo?</label>
                <select
                  name="grupo_size"
                  value={formData.grupo_size}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition font-body"
                >
                  <option value="">Selecciona</option>
                  <option value="5-10">5-10</option>
                  <option value="11-20">11-20</option>
                  <option value="21-30">21-30</option>
                  <option value="31-50">31-50</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 rounded-lg bg-gradient-cta-green text-primary-foreground font-bold text-base tracking-wide
                           transition-all hover:scale-[1.02] shadow-[0_0_40px_hsla(142,70%,45%,0.2)] disabled:opacity-60"
              >
                {loading ? "Enviando..." : "Crear mi polla gratis"}
              </button>

              <p className="text-muted-foreground/60 text-xs text-center font-body">
                Sin tarjeta de crédito. Sin instalación. Solo fútbol.
              </p>
            </form>
          ) : (
            <div className="dark-card rounded-2xl p-8 text-center space-y-6">
              <span className="text-6xl block">🎉</span>
              <h3 className="font-display text-3xl text-gradient-green-blue uppercase">
                ¡Tu polla está en camino!
              </h3>
              <p className="text-muted-foreground font-body">
                Te avisaremos cuando la plataforma esté lista para que armes tu polla.
              </p>
              <button
                onClick={shareWhatsApp}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-bold text-base tracking-wide
                           hover:opacity-90 transition-all"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492a.5.5 0 00.611.611l4.458-1.495A11.943 11.943 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-2.387 0-4.593-.757-6.402-2.044l-.447-.327-3.073 1.031 1.031-3.073-.327-.447A9.965 9.965 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
                </svg>
                Compartir por WhatsApp
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
