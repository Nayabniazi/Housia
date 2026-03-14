import { AlertCircle, Activity, Frown } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Stagger, StaggerItem } from "@/components/ui/Stagger";

export function EmpathyMirror() {
  const painPoints = [
    {
      icon: AlertCircle,
      text: "¿Perdés tiempo en picking manual de pedidos?",
    },
    {
      icon: Activity,
      text: "¿Tenés problemas con el control de stock en tiempo real?",
    },
    {
      icon: Frown,
      text: "¿Los envíos demoran y afectan tus ventas online?",
    },
  ];

  return (
    <section id="pain-points" className="bg-slate-100 py-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal width="100%" type="fade-down">
            <h2 className="mb-12 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl font-display">
              Gestionar la logística manual es la <br />
              Parte Más Difícil para Cualquier E-commerce.
            </h2>
          </Reveal>

          <Stagger className="space-y-6" stagger={0.2}>
            {painPoints.map((item, index) => (
              <StaggerItem key={index}>
                <div
                  className="flex items-center gap-4 rounded-lg bg-white p-6 border border-gray-200 transition-colors hover:bg-gray-50"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <p className="text-lg font-medium text-slate-700">{item.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal width="100%" delay={0.5} type="fade">
            <p className="mt-10 text-center text-slate-600">
              Esto no es solo &quot;crecer&quot;. Es una necesidad operativa que requiere un especialista en logística.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
