import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Calendar, 
  MapPin, 
  ArrowRight, 
  ChevronRight,
  Recycle,
  Globe,
  Zap,
  Info,
  Laptop,
  Smartphone,
  Watch,
  Usb
} from "lucide-react";

// --- Constants & Assets ---
const LOGO_DALE_PLAY = "/logos/dale-play.png";
const LOGO_HISPA = "/logos/hispa.png";
const LOGO_OBEL = "/logos/obel.svg";
const CALENDAR_URL = "https://calendar.google.com/calendar/u/0?cid=Y19jYzIyYjQ2NmM5Y2ZlOThhMGFkZTBjZTkyOWQyODgyM2YyMmVmNzY2OTczZWU1MTM2YmY2YWU3OTRiYzZjYmQwQGdyb3VwLmNhbGVuZGFyLmdvb2dsZS5jb20";

// Logo Components
const HispaLogo = ({ className = "h-8" }: { className?: string }) => <img src={LOGO_HISPA} alt="Hispa" className={className} referrerPolicy="no-referrer" />;
const ObelLogo = ({ className = "h-8" }: { className?: string }) => <img src={LOGO_OBEL} alt="Obel" className={className} referrerPolicy="no-referrer" />;
const DalePlayLogo = ({ className = "h-8" }: { className?: string }) => <img src={LOGO_DALE_PLAY} alt="Dale Play" className={className} referrerPolicy="no-referrer" />;

// --- Components ---

const Reveal = ({ children, className = "", delay = 0, ...props }: { children: React.ReactNode, className?: string, delay?: number, [key: string]: any }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
    className={className}
    {...props}
  >
    {children}
  </motion.div>
);

const SectionLabel = ({ children }: { children: React.ReactNode }) => (
  <div className="flex items-center gap-3 mb-6">
    <div className="h-[1px] w-8 bg-primary/30" />
    <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-primary/60">{children}</span>
  </div>
);

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "¿Cómo me involucro?", href: "#ecosistema" },
    { label: "¿Dónde lo dejo?", href: "#donde" },
    { label: "Cronograma", href: "#semana" },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-[4vw] py-6 ${scrolled ? 'bg-background/80 backdrop-blur-xl py-4 shadow-sm' : ''}`}>
      <div className="max-w-[1400px] mx-auto grid grid-cols-3 items-center">
        {/* Left: Logos */}
        <div className="flex items-center gap-4 md:gap-6 shrink-0">
          <DalePlayLogo className="h-4 md:h-6 object-contain" />
          <HispaLogo className="h-5 md:h-7 object-contain" />
          <ObelLogo className="h-5 md:h-7 object-contain" />
        </div>

        {/* Center: Desktop Nav links */}
        <div className="hidden xl:flex items-center justify-center gap-10">
          {navLinks.map((link) => (
            <a 
              key={link.label} 
              href={link.href}
              className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary/40 hover:text-primary transition-colors whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right: CTA */}
        <div className="flex items-center justify-end gap-4 shrink-0">
          <a 
            href={CALENDAR_URL} 
            target="_blank"
            className="bg-primary text-white px-8 py-3 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-primary-container transition-all shadow-lg shadow-primary/10 active:scale-95"
          >
            Agendar
          </a>
        </div>
      </div>
    </nav>
  );
};

const Countdown = () => {
  const [timeLeft, setTimeLeft] = useState({ d: "00", h: "00", m: "00" });

  useEffect(() => {
    const target = new Date("2026-04-20T09:00:00-03:00").getTime();
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const diff = target - now;
      if (diff <= 0) {
        setTimeLeft({ d: "00", h: "00", m: "00" });
        clearInterval(timer);
        return;
      }
      setTimeLeft({
        d: String(Math.floor(diff / 86400000)).padStart(2, "0"),
        h: String(Math.floor((diff % 86400000) / 3600000)).padStart(2, "0"),
        m: String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0"),
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex gap-8 items-baseline">
      <div className="flex flex-col">
        <span className="font-serif text-5xl md:text-7xl text-primary leading-none">{timeLeft.d}</span>
        <span className="text-[9px] font-bold uppercase tracking-widest text-primary/40 mt-2">Días</span>
      </div>
      <div className="flex flex-col">
        <span className="font-serif text-5xl md:text-7xl text-primary leading-none">{timeLeft.h}</span>
        <span className="text-[9px] font-bold uppercase tracking-widest text-primary/40 mt-2">Horas</span>
      </div>
      <div className="flex flex-col">
        <span className="font-serif text-5xl md:text-7xl text-primary leading-none">{timeLeft.m}</span>
        <span className="text-[9px] font-bold uppercase tracking-widest text-primary/40 mt-2">Min</span>
      </div>
    </div>
  );
};

const nf = new Intl.NumberFormat("es-AR");
const formatWeight = (kg: number) =>
  kg >= 1000 ? `${(kg / 1000).toLocaleString("es-AR", { maximumFractionDigits: 1 })} t` : `${nf.format(kg)} kg`;
const formatEnergy = (kwh: number) =>
  kwh >= 1000 ? `${(kwh / 1000).toLocaleString("es-AR", { maximumFractionDigits: 1 })} MWh` : `${nf.format(kwh)} kWh`;

const ImpactCalculator = () => {
  const [devices, setDevices] = useState(150);
  const stats = useMemo(() => ({
    kg: Math.round(devices * 1.8),
    co2: Math.round(devices * 2.4),
    energy: Math.round(devices * 12)
  }), [devices]);

  return (
    <div className="bg-surface-container-low rounded-[2rem] p-8 md:p-12 border border-outline-variant/30">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <div>
          <SectionLabel>Impacto Colectivo</SectionLabel>
          <h3 className="font-serif text-4xl md:text-5xl mb-6 leading-tight">Visualizá nuestra huella.</h3>
          <p className="text-on-surface-variant text-base mb-10 leading-relaxed">
            Si cada integrante del ecosistema aporta solo un dispositivo, el impacto se multiplica rápidamente. Ajustá la cantidad para ver lo que podemos lograr juntos.
          </p>

          <div className="space-y-6">
            <div className="flex justify-between items-end mb-2">
              <span className="text-[11px] font-bold uppercase tracking-widest text-primary/60">Dispositivos</span>
              <span className="font-serif text-3xl text-primary">{nf.format(devices)}</span>
            </div>
            <input
              type="range"
              min="0"
              max="300"
              step="10"
              value={devices}
              onChange={(e) => setDevices(parseInt(e.target.value))}
              className="w-full h-1 bg-primary/10 rounded-full appearance-none cursor-pointer accent-primary"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {[
            { label: "Residuos recuperados", value: formatWeight(stats.kg), icon: Recycle },
            { label: "CO₂ evitado", value: formatWeight(stats.co2), icon: Globe },
            { label: "Energía ahorrada", value: formatEnergy(stats.energy), icon: Zap }
          ].map((item, i) => (
            <div key={i} className="bg-background rounded-2xl p-6 flex items-center gap-6 border border-outline-variant/20">
              <div className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center text-primary">
                <item.icon className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[9px] font-bold uppercase tracking-widest text-primary/40 mb-0.5">{item.label}</p>
                <p className="font-serif text-2xl text-primary">{item.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <p className="text-[10px] text-on-surface-variant/60 mt-10 max-w-xl leading-relaxed">
        Estimación basada en promedios de RAEE pequeños y medianos: ~1,8 kg por dispositivo, 1,44 kg de CO₂ evitado por kg reciclado (ONU/ITU) y 6–7 kWh ahorrados por kg en la recuperación de materiales.
      </p>
    </div>
  );
};

export default function App() {
  return (
    <div className="min-h-screen selection:bg-primary/10 selection:text-primary">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="pt-40 pb-24 md:pt-56 md:pb-40 px-[6vw] relative overflow-hidden" id="inicio">
          <div className="absolute top-[10%] right-[-5%] w-[40%] h-[40%] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
          
          <div className="max-w-[1400px] mx-auto">
            <div className="grid lg:grid-cols-[1fr_400px] gap-20 items-center">
              <div>
                <Reveal>
                  <SectionLabel>Iniciativa 2026</SectionLabel>
                  <h1 className="font-serif text-6xl md:text-8xl lg:text-[10rem] leading-[0.9] tracking-tighter mb-12">
                    Dale Play <br />
                    <span className="serif-italic text-primary/20">actúa.</span>
                  </h1>
                </Reveal>
                <Reveal delay={0.2}>
                  <p className="text-xl md:text-2xl text-on-surface-variant max-w-2xl leading-relaxed mb-12">
                    Semana de reciclaje tecnológico. Del <span className="text-primary font-medium">20 al 24 de abril</span>, transformamos residuos en recursos responsables.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <a 
                      href={CALENDAR_URL} 
                      target="_blank"
                      className="bg-primary text-white px-10 py-5 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-primary-container transition-all shadow-xl shadow-primary/10 flex items-center gap-3"
                    >
                      <Calendar className="w-4 h-4" /> Agendar ahora
                    </a>
                    <a 
                      href="#ecosistema"
                      className="border border-outline-variant text-primary px-10 py-5 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-surface-container transition-all flex items-center gap-3"
                    >
                      Ver más <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </Reveal>
              </div>
              <Reveal delay={0.4} className="hidden lg:block bg-surface-container/30 backdrop-blur-sm p-12 rounded-[3rem] border border-outline-variant/10">
                <Countdown />
              </Reveal>
            </div>
          </div>
        </section>

        {/* Ecosistema / Propósito */}
        <section className="py-24 md:py-40 px-[6vw] bg-surface-container-low/50" id="ecosistema">
          <div className="max-w-[1400px] mx-auto">
            <div className="grid lg:grid-cols-12 gap-12">
              <div className="lg:col-span-12 flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-8">
                <Reveal className="max-w-2xl">
                  <SectionLabel>El Ecosistema</SectionLabel>
                  <h2 className="font-serif text-4xl md:text-6xl leading-tight">
                    Unidos por una <span className="serif-italic">huella responsable.</span>
                  </h2>
                </Reveal>
                <Reveal delay={0.2} className="flex gap-12 items-center">
                  <DalePlayLogo className="h-8 opacity-70 hover:opacity-100 transition-all grayscale hover:grayscale-0" />
                  <HispaLogo className="h-10 opacity-70 hover:opacity-100 transition-all grayscale hover:grayscale-0" />
                  <ObelLogo className="h-10 opacity-70 hover:opacity-100 transition-all grayscale hover:grayscale-0" />
                </Reveal>
              </div>

              <div className="lg:col-span-12 bg-surface-container rounded-[2.5rem] p-10 md:p-16 border border-outline-variant/20 h-full flex flex-col justify-center">
                <Reveal>
                  <p className="text-on-surface-variant text-lg md:text-xl leading-relaxed">
                    Hoy palabras como tecnología, IA y agentes no son solo vocabulario de pasillo — hace ya unos meses aparecen en los presupuestos, en los procesos, y en las decisiones del día a día. Juntar los residuos tecnológicos no es descartar hardware viejo: es decir algo sobre cómo nos relacionamos con la tecnología — no solo adoptarla, sino hacernos responsables de ella.
                  </p>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* ¿Qué traer? Central Section */}
        <section className="py-24 md:py-40 bg-background px-[6vw]">
          <div className="max-w-[1400px] mx-auto">
            <div className="text-center mb-20">
              <Reveal>
                <SectionLabel>Logística de residuos</SectionLabel>
                <h2 className="font-serif text-5xl md:text-7xl mb-6">¿Qué puedo traer?</h2>
                <p className="text-on-surface-variant max-w-2xl mx-auto">
                  Recolectamos cualquier dispositivo electrónico pequeño o mediano, que tengas en casa o en la ofi, funcione o no funcione.
                </p>
              </Reveal>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: "Computación", items: "Laptops, portátiles, teclados, mouse, cables, monitores pequeños.", icon: Laptop },
                { title: "Telefonía", items: "Celulares, tablets, cargadores, baterías integradas, smartwatches.", icon: Smartphone },
                { title: "Periféricos", items: "Auriculares, webcams, discos externos, pendrives, cámaras.", icon: Usb },
                { title: "Accesorios", items: "Relojes digitales, calculadoras, reproductores de música.", icon: Watch }
              ].map((cat, i) => (
                <Reveal key={i} delay={i * 0.1} className="bg-surface-container-low rounded-[2rem] p-8 border border-outline-variant/10 text-center flex flex-col items-center">
                  <div className="w-14 h-14 rounded-full bg-primary/5 flex items-center justify-center text-primary mb-6">
                    <cat.icon className="w-6 h-6" />
                  </div>
                  <h4 className="font-serif text-2xl mb-3">{cat.title}</h4>
                  <p className="text-on-surface-variant text-sm leading-relaxed">{cat.items}</p>
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-16 bg-primary-container/5 rounded-2xl p-8 border border-primary/10 flex flex-col md:flex-row items-center gap-8 justify-center max-w-4xl mx-auto">
              <div className="flex items-center gap-4 text-primary font-medium">
                <Info className="w-6 h-6 opacity-30" />
                <span>¿Dudas con algún objeto?</span>
              </div>
              <a href="mailto:hub@obel.la" className="text-[10px] font-bold uppercase tracking-widest text-primary hover:underline underline-offset-8">
                Consultar por mail a hub@obel.la →
              </a>
            </Reveal>
          </div>
        </section>

        {/* Puntos de Recolección */}
        <section className="py-24 md:py-40 bg-surface-container-high/30 px-[6vw]" id="donde">
          <div className="max-w-[1400px] mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
              <Reveal>
                <SectionLabel>Ubicaciones</SectionLabel>
                <h2 className="font-serif text-5xl md:text-7xl">Puntos de recolección.</h2>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="text-on-surface-variant max-w-xs text-sm leading-relaxed">
                  Sedes habilitadas para recibir tus dispositivos durante toda la semana.
                </p>
              </Reveal>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {[
                { name: "Dale Play", loc: "El Salvador 5500", label: "Sede Central", logo: <DalePlayLogo className="h-8" /> },
                { name: "Hispa", loc: "Humboldt 1500", label: "Estudios & Producción", logo: <HispaLogo className="h-10" /> },
                { name: "Obel", loc: "Dorrego 2079", label: "Hub Tecnológico", logo: <ObelLogo className="h-10" /> },
              ].map((point, i) => (
                <Reveal key={i} delay={i * 0.1} className="bg-background rounded-[2rem] p-10 border border-outline-variant/20 hover:border-primary/20 transition-all group min-h-[300px] flex flex-col items-center text-center">
                  <div className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center text-primary mb-8 group-hover:bg-primary group-hover:text-white transition-all">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div className="mb-4">
                    {point.logo}
                  </div>
                  <p className="text-[9px] font-bold uppercase tracking-widest text-primary/40 mb-2">{point.label}</p>
                  <h4 className="font-serif text-3xl mb-4">{point.name}</h4>
                  <p className="text-on-surface-variant text-sm mb-auto">{point.loc}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Cronograma */}
        <section className="py-24 md:py-40 px-[6vw]" id="semana">
          <div className="max-w-[1000px] mx-auto">
            <Reveal className="text-center mb-24">
              <SectionLabel>La Semana</SectionLabel>
              <h2 className="font-serif text-5xl md:text-7xl mb-8">Día a día.</h2>
            </Reveal>

            <div className="space-y-12">
              {[
                { date: "20 ABR", title: "Apertura de puntos", desc: "Comienza la recepción oficial en todas las sedes del ecosistema." },
                { date: "21-23 ABR", title: "Recolección activa", desc: "Días centrales para acercar tus dispositivos y sumar al impacto colectivo." },
                { date: "24 ABR", title: "Cierre y retiro", desc: "Puro Scrap retira el material para su procesamiento y reciclaje final." }
              ].map((item, i) => (
                <Reveal key={i} delay={i * 0.1} className="grid md:grid-cols-[140px_1fr] gap-8 items-start border-b border-outline-variant/10 pb-12 last:border-0">
                  <span className="font-serif text-3xl text-primary/20">{item.date}</span>
                  <div>
                    <h4 className="font-serif text-3xl mb-3">{item.title}</h4>
                    <p className="text-on-surface-variant text-lg leading-relaxed">{item.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Impacto */}
        <section className="py-24 md:py-40 px-[6vw]" id="impacto">
          <div className="max-w-[1400px] mx-auto">
            <div className="text-center mb-20">
              <Reveal>
                <SectionLabel>Visión 2026</SectionLabel>
                <h2 className="font-serif text-4xl md:text-6xl mb-6">Nuestro impacto proyectado.</h2>
              </Reveal>
            </div>
            <Reveal>
              <ImpactCalculator />
            </Reveal>
          </div>
        </section>

        {/* Destino Final & Alianzas */}
        <section className="py-24 md:py-40 bg-surface-container-low px-[6vw]">
          <div className="max-w-[1400px] mx-auto">
            <Reveal className="mb-20 text-center">
              <SectionLabel>Impacto Directo</SectionLabel>
              <h2 className="font-serif text-4xl md:text-6xl max-w-3xl mx-auto">Aliados en la <span className="serif-italic">transformación.</span></h2>
            </Reveal>
            <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-stretch">
              <Reveal className="bg-primary rounded-[3rem] p-10 md:p-16 flex flex-col justify-center text-white relative overflow-hidden group">
                 <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-110 transition-transform duration-1000" />
                 <Recycle className="w-16 h-16 mb-8 opacity-30" />
                 <h3 className="font-serif text-4xl mb-8">Puro Scrap</h3>
                 <p className="text-white/80 text-lg leading-relaxed mb-10">
                   Fundación especializada en reciclaje de residuos electrónicos. Se encarga del retiro, asegura un destino responsable para los materiales y en el proceso genera empleo en el circuito del reciclaje.
                 </p>
              </Reveal>

              <Reveal delay={0.2} className="bg-surface-container rounded-[3rem] p-10 md:p-16 border border-outline-variant/30 flex flex-col justify-center relative overflow-hidden shadow-sm">
                 <div className="h-1 w-20 bg-primary/20 mb-8" />
                 <h3 className="font-serif text-4xl mb-8">Fundación Equidad</h3>
                 <p className="text-on-surface-variant text-lg leading-relaxed mb-10">
                   Si tenés varias compus o monitores, yo me puedo hacer cargo de llevarlas a <strong className="text-primary font-medium">Fundación Equidad</strong> donde las reciclan y las donan a personas que necesitan.
                 </p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-24 md:py-40 bg-primary-container text-white px-[6vw] text-center overflow-hidden relative">
          <div className="absolute inset-0 opacity-5 pointer-events-none">
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-white blur-[120px]" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-white blur-[120px]" />
          </div>
          
          <Reveal className="max-w-2xl mx-auto relative z-10">
            <h2 className="font-serif text-5xl md:text-8xl mb-10 leading-tight">
              ¿Nos ayudás con la <span className="serif-italic">limpieza?</span>
            </h2>
            <p className="text-white/50 text-lg mb-12 max-w-md mx-auto leading-relaxed">
              Sumá el evento a tu calendario y recibí el recordatorio para el lunes 20.
            </p>
            <a 
              href={CALENDAR_URL} 
              target="_blank"
              className="inline-block bg-white text-primary px-12 py-5 rounded-full text-[11px] font-bold uppercase tracking-widest hover:scale-105 transition-all shadow-2xl shadow-black/10"
            >
              Agendar en Google Calendar
            </a>
          </Reveal>
        </section>
      </main>

      <footer className="py-16 px-[6vw] border-t border-outline-variant/10 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-12">
          <DalePlayLogo className="h-5 opacity-20 grayscale" />
          <HispaLogo className="h-6 opacity-30 grayscale" />
          <ObelLogo className="h-6 opacity-30 grayscale" />
        </div>
        <div className="flex flex-col md:items-end gap-2">
          <span className="text-[9px] font-bold tracking-widest uppercase text-primary/20">© 2026 E-Waste Week • Iniciativa interna</span>
        </div>
      </footer>
    </div>
  );
}
