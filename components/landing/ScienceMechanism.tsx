import { TestTube, Droplet, Bone } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Stagger, StaggerItem } from "@/components/ui/Stagger";

export function ScienceMechanism() {
  const mechanisms = [
    {
      icon: TestTube,
      title: "Eficiencia",
      description: "Manejo profesional de mercadería con estándares de calidad..",
    },
    {
      icon: Droplet,
      title: "Tecnología",
      description: "Control de stock digital y transparente.",
    },
    {
      icon: Bone,
      title: "Flexibilidad",
      description: "Pagás solo por lo que usás.",
    },
  ];

  return (
    <section id="science" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <Reveal width="100%">
            <span className="text-blue-600 font-semibold tracking-wider uppercase text-sm"> </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl font-display">
              Por qué nosotros <br />
            </h2>
          </Reveal>
        </div>

        <Stagger className="grid gap-8 md:grid-cols-3" stagger={0.2}>
          {mechanisms.map((item, index) => (
            <StaggerItem key={index} type="scale">
              <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-white border border-slate-200 transition-all hover:bg-slate-50 hover:-translate-y-2 hover:shadow-xl duration-300 h-full">
                <div className="h-16 w-16 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-600 mb-6 transition-transform group-hover:scale-110">
                  <item.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal width="100%" delay={0.6} type="fade-up">
          <div className="mt-16 rounded-3xl bg-slate-900 p-8 md:p-12 text-center text-white overflow-hidden relative group">
            <div className="relative z-10 transition-transform duration-500 group-hover:scale-[1.02]">
              <h3 className="text-2xl font-bold font-display mb-4 !text-white"></h3>
              <p className="text-slate-200 max-w-2xl mx-auto">
                Sin carga manual de datos. Integración 100% automática
              </p>
            </div>
            {/* Decorative background element */}
            <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
