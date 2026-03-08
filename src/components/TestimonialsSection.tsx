import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "María García",
    role: "Diseñadora UX",
    initials: "MG",
    quote: "El NovaPro Display transformó mi flujo de trabajo. Los colores son increíblemente precisos y la calidad es insuperable.",
    rating: 5,
  },
  {
    name: "Carlos Rodríguez",
    role: "Desarrollador",
    initials: "CR",
    quote: "El soporte técnico es excepcional. Respondieron en minutos y resolvieron mi consulta al instante. ¡Muy recomendado!",
    rating: 5,
  },
  {
    name: "Ana Martínez",
    role: "Emprendedora",
    initials: "AM",
    quote: "Desde que uso TimeSync Pro, mi productividad se disparó. La integración con mis apps es perfecta.",
    rating: 5,
  },
];

const TestimonialsSection = () => {
  return (
    <section className="bg-secondary/30 px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-14 text-center">
          <h2 className="text-3xl font-bold text-foreground sm:text-4xl">Lo que dicen nuestros clientes</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Miles de personas confían en nosotros. Estas son sus experiencias.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <Card key={t.name} className="border-border/50 bg-card">
              <CardContent className="p-6">
                {/* Stars */}
                <div className="mb-4 flex gap-0.5">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-sm leading-relaxed text-muted-foreground">"{t.quote}"</p>

                {/* Author */}
                <div className="mt-5 flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-xs font-semibold text-primary-foreground">
                      {t.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="text-sm font-semibold text-foreground">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.role}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
