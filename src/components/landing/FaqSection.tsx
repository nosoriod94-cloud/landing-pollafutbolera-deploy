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
    a: "Para nada. Si sabes usar WhatsApp, puedes usar Polla Futbolera. Es así de simple.",
  },
  {
    q: "¿Cómo les comparto la polla a mi familia?",
    a: "Una vez crees tu polla, recibes un código de invitación. Lo compartes por WhatsApp y cada persona se registra sola. Tú solo te sientas a ver quién es el que más sabe.",
  },
  {
    q: "¿Qué pasa después del Mundial?",
    a: "La plataforma funciona durante todo el torneo (junio-julio 2026). Después de la final, el acceso se cierra. Es una experiencia para un evento único.",
  },
  {
    q: "¿Puedo organizar más de una polla?",
    a: "Sí. Puedes crear varias pollas para distintos grupos — la familia, el trabajo, los amigos. Cada una con su propio código.",
  },
  {
    q: "¿Es gratis de verdad?",
    a: "Crear tu polla e invitar a tu grupo es completamente gratis. Sin tarjeta de crédito, sin trucos.",
  },
  {
    q: "¿Cómo funciona el sistema de puntos?",
    a: "Cada acierto en fase de grupos vale 3 puntos. A medida que avanza el torneo, los puntos suben (4 en 16vos, 5 en octavos, 6 en cuartos, 8 en semis, 10 en la final). El que más sabe de fútbol, gana.",
  },
];

const FaqSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="py-20 md:py-28 bg-background-alt">
      <div ref={ref} className={`container mx-auto px-6 section-fade ${isVisible ? "visible" : ""}`}>
        <h2 className="font-display text-4xl md:text-[clamp(32px,5vw,56px)] text-center mb-16 uppercase">
          <span className="text-foreground">Preguntas </span>
          <span className="text-gradient-green-blue">frecuentes</span>
        </h2>

        <div className="max-w-2xl mx-auto">
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="dark-card rounded-xl px-6 border-none"
              >
                <AccordionTrigger className="text-foreground text-left text-sm md:text-base font-medium hover:no-underline py-5 font-body">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-sm pb-5 font-body">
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
