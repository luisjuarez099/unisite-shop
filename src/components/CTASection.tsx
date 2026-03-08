import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const CTASection = () => {
  return (
    <section className="px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-accent p-10 text-center shadow-2xl shadow-primary/20 sm:p-16">
          {/* Decorative circles */}
          <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" />
          <div className="pointer-events-none absolute -bottom-10 -left-10 h-56 w-56 rounded-full bg-white/5" />

          <h2 className="relative text-3xl font-bold text-primary-foreground sm:text-4xl">
            ¿Listo para empezar?
          </h2>
          <p className="relative mx-auto mt-4 max-w-lg text-lg text-primary-foreground/80">
            Únete a miles de personas que ya disfrutan de la mejor tecnología. Regístrate gratis hoy.
          </p>
          <div className="relative mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" className="bg-background px-8 text-foreground shadow-lg hover:bg-background/90">
              Crear cuenta gratis
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" className="border-primary-foreground/30 px-8 text-primary-foreground hover:bg-primary-foreground/10">
              Ver planes
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
