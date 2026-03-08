import { Sparkles } from "lucide-react";

const footerLinks = {
  Empresa: ["Sobre nosotros", "Equipo", "Carreras", "Blog"],
  Soporte: ["Centro de ayuda", "Contacto", "Estado del servicio", "FAQ"],
  Legal: ["Privacidad", "Términos", "Cookies", "Licencias"],
};

const Footer = () => {
  return (
    <footer id="contacto" className="border-t border-border bg-card px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#inicio" className="flex items-center gap-2 text-xl font-bold text-foreground">
              <Sparkles className="h-6 w-6 text-primary" />
              NovaTech
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Innovación y tecnología al alcance de todos. Construimos el futuro digital que mereces.
            </p>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="mb-4 text-sm font-semibold text-foreground">{title}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} NovaTech. Todos los derechos reservados.
          </p>
          <div className="flex gap-6">
            {["Twitter", "GitHub", "LinkedIn"].map((social) => (
              <a key={social} href="#" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
