import { Truck, ShieldCheck, Users, Zap } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Stagger, StaggerItem } from "@/components/ui/Stagger";

export function Authority() {
  return (
    <section id="about" className="py-20 bg-slate-50 border-b border-slate-200">
      <div className="container mx-auto px-4 md:px-6">

        <Reveal width="100%" type="fade-down">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 mb-12 font-display text-center">
            ¿Por qué HOUSIA?
          </h2>
        </Reveal>

        <Stagger className="grid grid-cols-2 gap-8 md:grid-cols-4 items-center justify-items-center opacity-70 grayscale hover:grayscale-0 transition-all duration-500" stagger={0.1}>
          {/* Logistics Features */}
          <StaggerItem type="scale">
            <div className="flex flex-col items-center gap-2 group cursor-default">
              <Truck className="h-12 w-12 text-blue-600 transition-transform group-hover:scale-110 duration-300" />
              <span className="font-bold text-sm text-slate-800">Especialistas en Mercado Libre y Tiendanube</span>
            </div>
          </StaggerItem>
          <StaggerItem type="scale">
            <div className="flex flex-col items-center gap-2 group cursor-default">
              <ShieldCheck className="h-12 w-12 text-blue-600 transition-transform group-hover:scale-110 duration-300" />
              <span className="font-bold text-sm text-slate-800">Almacenamiento seguro y certificado</span>
            </div>
          </StaggerItem>
          <StaggerItem type="scale">
            <div className="flex flex-col items-center gap-2 group cursor-default">
              <Users className="h-12 w-12 text-blue-600 transition-transform group-hover:scale-110 duration-300" />
              <span className="font-bold text-sm text-slate-800">Equipo de soporte dedicado 24/7</span>
            </div>
          </StaggerItem>
          <StaggerItem type="scale">
            <div className="flex flex-col items-center gap-2 group cursor-default">
              <Zap className="h-12 w-12 text-blue-600 transition-transform group-hover:scale-110 duration-300" />
              <span className="font-bold text-sm text-slate-800">Integración automática sin carga datos</span>
            </div>
          </StaggerItem>
        </Stagger>
      </div>
    </section>
  );
}
