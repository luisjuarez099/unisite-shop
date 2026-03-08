import { Shield, Truck, HeartHandshake, RefreshCcw, Clock, Award } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Garantía extendida",
    description: "Todos nuestros productos incluyen 3 años de garantía sin costos adicionales.",
  },
  {
    icon: Truck,
    title: "Envío gratuito",
    description: "Entregas rápidas y sin costo en pedidos superiores a $50 a todo el país.",
  },
  {
    icon: HeartHandshake,
    title: "Soporte 24/7",
    description: "Equipo de expertos disponible las 24 horas para resolver tus dudas.",
  },
  {
    icon: RefreshCcw,
    title: "Devoluciones fáciles",
    description: "30 días para devolver tu producto si no estás 100% satisfecho.",
  },
  {
    icon: Clock,
    title: "Entrega express",
    description: "Recibe tu pedido en menos de 24 horas con nuestra opción premium.",
  },
  {
    icon: Award,
    title: "Calidad certificada",
    description: "Productos certificados con los más altos estándares internacionales.",
  },
];

const FeaturesSection = () => {
  return (
    <section id="nosotros" className="px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-14 text-center">
          <h2 className="text-3xl font-bold text-foreground sm:text-4xl">¿Por qué elegirnos?</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Nos diferenciamos por nuestro compromiso con la excelencia y la satisfacción del cliente.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group flex gap-4 rounded-2xl border border-transparent p-6 transition-all duration-300 hover:border-border hover:bg-card hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-md shadow-primary/20">
                <feature.icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">{feature.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
