import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import confetti from "canvas-confetti";

const PRICE_ESPECIAL = 20000;
const PRICE_REGULAR = 50000;
const AHORRO = PRICE_REGULAR - PRICE_ESPECIAL;

const Especial = () => {
  const [formData, setFormData] = useState({ nombre: "", email: "", whatsapp: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const { error: dbError } = await supabase.from("leads_especial").insert({
      name: formData.nombre,
      email: formData.email,
      whatsapp: formData.whatsapp,
      price: PRICE_ESPECIAL,
      source: "grupo_especial",
    });

    if (dbError) {
      setLoading(false);
      setError("Hubo un error al registrarte. Intenta de nuevo.");
      console.error("Registration error:", dbError);
      return;
    }

    const { error: fnError } = await supabase.functions.invoke("send-payment-email", {
      body: {
        name: formData.nombre,
        email: formData.email,
        whatsapp: formData.whatsapp,
        price: PRICE_ESPECIAL,
        source: "grupo_especial",
      },
    });

    setLoading(false);

    if (fnError) {
      console.error("Email send error:", fnError);
    }

    setSubmitted(true);
    toast.success("¡Listo! Revisa tu correo con los detalles de pago");

    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 },
      colors: ["#22C55E", "#08B4F8", "#E4E9F0"],
    });
  };

  const formatCOP = (n: number) =>
    `$${n.toLocaleString("es-CO")}`;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Hero compacto */}
      <header className="pt-10 pb-6 px-6 text-center">
        <h1 className="font-display text-3xl md:text-4xl text-primary uppercase tracking-wider mb-1">
          ⚽ Polla Futbolera
        </h1>
        <p className="text-muted-foreground font-body text-sm">Mundial 2026</p>
      </header>

      {/* Value prop section */}
      <section className="px-5 pb-10">
        <div className="max-w-md mx-auto text-center mb-8">
          <h2 className="font-display text-2xl md:text-3xl text-foreground uppercase leading-tight mb-4">
            Más que puntos.<br />
            <span className="text-gradient-green-blue">Es vivir el Mundial juntos.</span>
          </h2>
          <p className="text-muted-foreground font-body text-sm leading-relaxed">
            Cada gol, cada sorpresa, cada predicción se convierte en una excusa para reírse, picarse y celebrar con los tuyos.
          </p>
        </div>

        <div className="max-w-md mx-auto grid grid-cols-1 gap-4">
          <div className="dark-card rounded-xl p-5 border-primary/20">
            <div className="flex items-start gap-3">
              <span className="text-2xl">❤️</span>
              <div>
                <h3 className="font-display text-base text-foreground uppercase mb-1">Momentos que unen</h3>
                <p className="text-muted-foreground font-body text-sm">Cada pronóstico es una excusa para hablar, reírse y sentir el Mundial junto a quienes más quieres.</p>
              </div>
            </div>
          </div>
          <div className="dark-card rounded-xl p-5 border-primary/20">
            <div className="flex items-start gap-3">
              <span className="text-2xl">👨‍👩‍👧‍👦</span>
              <div>
                <h3 className="font-display text-base text-foreground uppercase mb-1">Para toda la familia</h3>
                <p className="text-muted-foreground font-body text-sm">Amigos, primos, compañeros de oficina — todos se unen con un solo código.</p>
              </div>
            </div>
          </div>
          <div className="dark-card rounded-xl p-5 border-primary/20">
            <div className="flex items-start gap-3">
              <span className="text-2xl">📱</span>
              <div>
                <h3 className="font-display text-base text-foreground uppercase mb-1">Cero complicaciones</h3>
                <p className="text-muted-foreground font-body text-sm">Olvídate de las hojas de Excel. Todo se actualiza automáticamente desde tu celular.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="flex-1 flex flex-col items-center px-5 pb-12">
        {/* Promo banner */}
        <div className="w-full max-w-md text-center mb-8 space-y-3">
          <span className="inline-block text-4xl">🎉</span>
          <h2 className="font-display text-2xl md:text-3xl text-foreground uppercase leading-tight">
            Precio exclusivo<br />
            <span className="text-gradient-green-blue">para ti</span>
          </h2>
          <p className="text-muted-foreground font-body text-sm leading-relaxed max-w-sm mx-auto">
            Por ser parte de nuestros grupos de confianza, obtén tu licencia para el Mundial 2026 a un precio especial.
          </p>
        </div>

        {/* Pricing highlight */}
        <div className="w-full max-w-md mb-8">
          <div className="dark-card rounded-2xl p-6 border-primary/30 shadow-[0_0_30px_hsla(142,70%,45%,0.08)] text-center space-y-4">
            {/* Precio especial */}
            <div>
              <p className="text-muted-foreground font-body text-xs uppercase tracking-wider mb-1">Precio especial</p>
              <span className="font-display text-5xl text-gradient-green-blue">
                {formatCOP(PRICE_ESPECIAL)}
              </span>
              <span className="text-muted-foreground font-body text-sm ml-1">COP</span>
            </div>

            {/* Precio regular tachado */}
            <p className="text-muted-foreground/60 font-body text-sm line-through">
              Precio regular: {formatCOP(PRICE_REGULAR)} COP
            </p>

            {/* Badge de ahorro */}
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-4 py-2">
              <span className="text-primary font-bold font-body text-sm">
                🔥 Ahorras {formatCOP(AHORRO)} COP
              </span>
            </div>

            {/* Features */}
            <div className="text-left space-y-2 pt-2 border-t border-border">
              {[
                "Crea y administra 3 pollas",
                "Hasta 50 participantes por polla",
                "Tabla de posiciones en tiempo real",
                "Nombre personalizado para cada polla",
              ].map((f) => (
                <div key={f} className="flex items-start gap-2">
                  <span className="text-primary text-sm mt-0.5">✓</span>
                  <span className="text-muted-foreground font-body text-sm">{f}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Formulario */}
        <div className="w-full max-w-md">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="dark-card rounded-2xl p-8 space-y-5">
              <h3 className="font-display text-xl text-center text-foreground uppercase">
                Reclama tu precio especial
              </h3>

              <div>
                <label className="block text-muted-foreground text-sm mb-1 font-body">
                  Nombre completo *
                </label>
                <input
                  type="text"
                  name="nombre"
                  required
                  minLength={2}
                  value={formData.nombre}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition font-body"
                  placeholder="Tu nombre"
                />
              </div>

              <div>
                <label className="block text-muted-foreground text-sm mb-1 font-body">
                  WhatsApp *
                </label>
                <input
                  type="tel"
                  name="whatsapp"
                  required
                  value={formData.whatsapp}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition font-body"
                  placeholder="3001234567"
                />
              </div>
              <div>
                <label className="block text-muted-foreground text-sm mb-1 font-body">
                  Correo electrónico *
                </label>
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

              {error && (
                <p className="text-destructive text-sm text-center font-body">{error}</p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 rounded-lg bg-gradient-cta-green text-primary-foreground font-bold text-base tracking-wide transition-all hover:scale-[1.02] shadow-[0_0_40px_hsla(142,70%,45%,0.2)] disabled:opacity-60"
              >
                {loading ? "Enviando..." : "Quiero mi licencia ⚽"}
              </button>

              <p className="text-muted-foreground/60 text-xs text-center font-body">
                Te enviaremos los detalles de pago a tu correo.
              </p>
            </form>
          ) : (
            <div className="dark-card rounded-2xl p-8 text-center space-y-5">
              <span className="text-5xl block">🎉</span>
              <h3 className="font-display text-2xl text-gradient-green-blue uppercase">
                ¡Registro exitoso!
              </h3>
              <p className="text-muted-foreground font-body text-sm">
                Revisa tu correo electrónico con los detalles de pago para activar tu licencia a precio especial.
              </p>
            </div>
          )}
        </div>
      </main>

      <footer className="py-4 text-center border-t border-border">
        <p className="text-muted-foreground/50 font-body text-xs">
          © 2025 Polla Futbolera. Todos los derechos reservados.
        </p>
      </footer>
    </div>
  );
};

export default Especial;
