import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "¿Necesito saber de tecnología para usar la plataforma?",
    a: "Para nada. Si sabes usar WhatsApp, puedes usar la Polla Mundialista. Es así de simple.",
  },
  {
    q: "¿Cómo les comparto la polla a mi familia?",
    a: "Una vez actives tu licencia, recibes un enlace. Lo compartes por WhatsApp y cada persona se registra sola. Tú solo te sientas a ver quién es el que más sabe.",
  },
  {
    q: "¿Qué pasa después del Mundial?",
    a: "La plataforma funciona durante todo el torneo (junio-julio 2026). Después de la final, el acceso se cierra. Es una experiencia para un evento único.",
  },
  {
    q: "¿Puedo organizar más de una polla?",
    a: "La licencia es para un grupo de hasta 50 personas. Si quieres organizar un grupo más grande o varios grupos, escríbenos por WhatsApp.",
  },
  {
    q: "¿El pago es mensual?",
    a: "No. Es un solo pago y listo. Sin suscripciones, sin renovaciones, sin letra pequeña.",
  },
  {
    q: "¿Cómo funciona el sistema de puntos?",
    a: "Cada acierto en fase de grupos vale 3 puntos. A medida que avanza el torneo, los puntos suben (4 en 16vos, 5 en octavos, 6 en cuartos, 8 en semis, 10 en la final). El que más sabe de fútbol, gana.",
  },
];

const FaqSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="py-20 md:py-28 bg-background">
      <div ref={ref} className={`container mx-auto px-6 section-fade ${isVisible ? "visible" : ""}`}>
        <h2 className="font-display text-4xl md:text-5xl text-center mb-16">
          <span className="text-foreground">Preguntas </span>
          <span className="text-gradient-gold">frecuentes</span>
        </h2>

        <div className="max-w-2xl mx-auto">
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="glass-card rounded-xl px-6 border-none"
              >
                <AccordionTrigger className="text-foreground text-left text-sm md:text-base font-medium hover:no-underline py-5">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-foreground/60 text-sm pb-5">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
