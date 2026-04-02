import { useState } from "react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { supabase } from "@/integrations/supabase/client";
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
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const { error: dbError } = await supabase.from("registros").insert({
      nombre: formData.nombre,
      email: formData.email,
      whatsapp: formData.whatsapp,
      ciudad: formData.ciudad || null,
      grupo_size: formData.grupo_size || null,
    });

    setLoading(false);

    if (dbError) {
      setError("Hubo un error al registrarte. Intenta de nuevo.");
      console.error("Registration error:", dbError);
      return;
    }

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
          <span className="text-foreground">Tu Mundial.</span>
          <br />
          <span className="text-gradient-green-blue">Tu polla. Tu precio.</span>
        </h2>
        <p className="text-center text-muted-foreground font-body mb-16 max-w-xl mx-auto">
          Licencia única. Sin suscripciones. Sin sorpresas.
        </p>

        {/* Pricing Card */}
        <div className="max-w-md mx-auto mb-16">
          <div className="dark-card rounded-2xl p-8 border-primary/30 shadow-[0_0_30px_hsla(142,70%,45%,0.08)] relative overflow-hidden">
            {/* Popular badge */}
            <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs font-bold px-4 py-1 rounded-bl-lg uppercase tracking-wider">
              Único pago
            </div>

            <div className="text-center mb-6">
              <p className="text-muted-foreground font-body text-sm uppercase tracking-wider mb-2">Licencia Polla Futbolera</p>
              <div className="flex items-baseline justify-center gap-1">
                <span className="font-display text-5xl md:text-6xl text-gradient-green-blue">$50,000</span>
                <span className="text-muted-foreground font-body text-sm">.00 COP</span>
              </div>
              <p className="text-muted-foreground/70 font-body text-sm mt-1">Pago único · Sin renovaciones</p>
            </div>

            <div className="space-y-3 mb-8">
              <div className="flex items-start gap-3">
                <span className="text-primary mt-0.5">✓</span>
                <span className="text-muted-foreground font-body text-sm">Crea y administra <span className="text-foreground font-semibold">3 pollas</span></span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-primary mt-0.5">✓</span>
                <span className="text-muted-foreground font-body text-sm">Hasta <span className="text-foreground font-semibold">50 participantes</span> por polla</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-primary mt-0.5">✓</span>
                <span className="text-muted-foreground font-body text-sm">Nombre personalizado para cada polla</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-primary mt-0.5">✓</span>
                <span className="text-muted-foreground font-body text-sm">Aprueba participantes manualmente</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-primary mt-0.5">✓</span>
                <span className="text-muted-foreground font-body text-sm">Tabla de posiciones en tiempo real</span>
              </div>
            </div>

            <div className="border-t border-border pt-4">
              <p className="text-muted-foreground/70 font-body text-xs text-center">
                ¿Necesitas más participantes? Agrega batches de <span className="text-foreground font-semibold">25 participantes</span> adicionales por polla por solo <span className="text-foreground font-semibold">$9,999 COP</span>.
              </p>
            </div>
          </div>
        </div>

        {/* Registration form */}
        <div className="max-w-lg mx-auto">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="dark-card rounded-2xl p-8 space-y-5">
              <h3 className="font-display text-2xl text-center text-foreground mb-2 uppercase">
                Regístrate y te contactamos
              </h3>
              <p className="text-center text-muted-foreground/70 font-body text-sm mb-4">
                Déjanos tus datos y coordinamos el pago para activar tu licencia.
              </p>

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

              {error && (
                <p className="text-destructive text-sm text-center font-body">{error}</p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 rounded-lg bg-gradient-cta-green text-primary-foreground font-bold text-base tracking-wide
                           transition-all hover:scale-[1.02] shadow-[0_0_40px_hsla(142,70%,45%,0.2)] disabled:opacity-60"
              >
                {loading ? "Enviando..." : "Quiero mi licencia"}
              </button>

              <p className="text-muted-foreground/60 text-xs text-center font-body">
                Te contactaremos por WhatsApp para coordinar el pago.
              </p>
            </form>
          ) : (
            <div className="dark-card rounded-2xl p-8 text-center space-y-6">
              <span className="text-6xl block">🎉</span>
              <h3 className="font-display text-3xl text-gradient-green-blue uppercase">
                ¡Registro exitoso!
              </h3>
              <p className="text-muted-foreground font-body">
                Te contactaremos pronto por WhatsApp para coordinar el pago y activar tu licencia.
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
