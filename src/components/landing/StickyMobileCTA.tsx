import { useState, useEffect } from "react";

const StickyMobileCTA = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 600);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToRegistro = () => {
    document.getElementById("registro")?.scrollIntoView({ behavior: "smooth" });
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 md:hidden safe-area-bottom bg-background/80 backdrop-blur-lg border-t border-border/20">
      <button
        onClick={scrollToRegistro}
        className="w-full py-3 rounded-lg bg-gradient-cta-green text-primary-foreground font-bold text-base tracking-wide
                   shadow-[0_0_30px_hsla(142,70%,45%,0.25)]"
      >
        Crear mi polla gratis
      </button>
    </div>
  );
};

export default StickyMobileCTA;
