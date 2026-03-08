import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Monitor, Headphones, Watch, Cpu } from "lucide-react";

const products = [
  {
    icon: Monitor,
    name: "NovaPro Display",
    description: "Monitor 4K ultra-delgado con colores HDR vibrantes y tasa de refresco de 144Hz.",
    price: "$899",
    badge: "Más vendido",
  },
  {
    icon: Headphones,
    name: "SoundWave Elite",
    description: "Auriculares con cancelación de ruido activa y 40h de batería premium.",
    price: "$349",
    badge: "Nuevo",
  },
  {
    icon: Watch,
    name: "TimeSync Pro",
    description: "Smartwatch con GPS integrado, monitor de salud y diseño elegante.",
    price: "$299",
    badge: null,
  },
  {
    icon: Cpu,
    name: "CoreEngine X1",
    description: "Procesador de última generación para workstations de alto rendimiento.",
    price: "$599",
    badge: "Popular",
  },
];

const ProductsSection = () => {
  return (
    <section id="productos" className="bg-secondary/30 px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-14 text-center">
          <h2 className="text-3xl font-bold text-foreground sm:text-4xl">Productos Destacados</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Tecnología de vanguardia seleccionada para elevar tu experiencia digital.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <Card
              key={product.name}
              className="group relative overflow-hidden border-border/50 bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5"
            >
              <CardContent className="flex flex-col items-start p-6">
                {/* Icon */}
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 text-primary transition-colors group-hover:from-primary/20 group-hover:to-accent/20">
                  <product.icon className="h-6 w-6" />
                </div>

                {/* Badge */}
                {product.badge && (
                  <Badge className="mb-3 bg-primary/10 text-primary hover:bg-primary/15">
                    {product.badge}
                  </Badge>
                )}

                {/* Content */}
                <h3 className="text-lg font-semibold text-foreground">{product.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {product.description}
                </p>

                {/* Price & CTA */}
                <div className="mt-5 flex w-full items-center justify-between">
                  <span className="text-xl font-bold text-foreground">{product.price}</span>
                  <Button size="sm" variant="outline" className="transition-colors group-hover:border-primary group-hover:text-primary">
                    Ver más
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
