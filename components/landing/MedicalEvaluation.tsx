'use client';

import { motion } from 'framer-motion';
import { Zap, Database, Coins, Cog } from 'lucide-react';

export function MedicalEvaluation() {
  const evaluationReasons = [
    {
      icon: Zap,
      title: "Eficiencia",
      description: "Manejo profesional de mercancías con estándares de calidad."
    },
    {
      icon: Database,
      title: "Tecnología",
      description: "Control de inventario digital y transparente."
    },
    {
      icon: Coins,
      title: "Flexibilidad",
      description: "Solo pagas por lo que utilizas."
    },
    {
      icon: Cog,
      title: "Integración",
      description: "Sin entrada de datos manual. Integración 100% automática."
    }
  ];

  return (
    <section id="why-us" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold tracking-tight text-slate-900 font-display">
            ¿Por Qué Nosotros?
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {evaluationReasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="rounded-xl bg-white border border-slate-200 p-8 hover:shadow-lg transition-shadow"
              >
                <div className="mb-4 flex justify-center">
                  <div className="rounded-full bg-primary/10 p-3">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-3 text-center">
                  {reason.title}
                </h3>
                <p className="text-slate-600 text-center text-sm">
                  {reason.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
