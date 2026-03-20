import { Send } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contacto" className="py-24 container mx-auto px-4">
      <div className="max-w-2xl mx-auto">
        <div className="mb-12 text-center">
          <h2 className="font-display text-3xl md:text-4xl text-foreground tracking-wide uppercase">
            Envía tu Testimonio
          </h2>
          <div className="w-16 h-0.5 bg-emerald-glow mt-4 mx-auto" />
          <p className="font-body text-muted-foreground mt-4 italic">
            ¿Has sido testigo de lo inexplicable? Comparte tu experiencia con
            nuestra comunidad de investigadores de lo arcano.
          </p>
        </div>

        <form className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="font-display text-xs tracking-widest uppercase text-muted-foreground block mb-2">
                Nombre
              </label>
              <input
                type="text"
                required
                className="w-full bg-card border border-border rounded-md px-4 py-3 text-foreground font-body placeholder:text-muted-foreground focus:outline-none focus:border-gold-dim transition-colors"
                placeholder="Tu nombre"
              />
            </div>
            <div>
              <label className="font-display text-xs tracking-widest uppercase text-muted-foreground block mb-2">
                Región
              </label>
              <input
                type="text"
                className="w-full bg-card border border-border rounded-md px-4 py-3 text-foreground font-body placeholder:text-muted-foreground focus:outline-none focus:border-gold-dim transition-colors"
                placeholder="Provincia o localidad"
              />
            </div>
          </div>

          <div>
            <label className="font-display text-xs tracking-widest uppercase text-muted-foreground block mb-2">
              Correo electrónico
            </label>
            <input
              type="email"
              required
              className="w-full bg-card border border-border rounded-md px-4 py-3 text-foreground font-body placeholder:text-muted-foreground focus:outline-none focus:border-gold-dim transition-colors"
              placeholder="correo@ejemplo.com"
            />
          </div>

          <div>
            <label className="font-display text-xs tracking-widest uppercase text-muted-foreground block mb-2">
              Tu Testimonio
            </label>
            <textarea
              required
              rows={5}
              className="w-full bg-card border border-border rounded-md px-4 py-3 text-foreground font-body placeholder:text-muted-foreground focus:outline-none focus:border-gold-dim transition-colors resize-none"
              placeholder="Describe lo que presenciaste..."
            />
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 font-display text-sm tracking-[0.15em] uppercase py-3 border border-gold-dim text-gold hover:bg-gold hover:text-accent-foreground transition-all duration-300"
          >
            <Send className="w-4 h-4" />
            Enviar Testimonio
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactSection;
