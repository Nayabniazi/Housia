'use client';

import { motion } from 'framer-motion';
import { TrendingUp, Shield, Users, Zap } from 'lucide-react';

export function WhyBaDog() {
  const features = [
    {
      icon: TrendingUp,
      title: "Especialización en Mercado Libre y Tiendanube"
    },
    {
      icon: Shield,
      title: "Servicios de almacenamiento seguros y certificados"
    },
    {
      icon: Users,
      title: "Equipo de soporte dedicado a tu crecimiento"
    },
    {
      icon: Zap,
      title: "Sincronización de inventario en tiempo real"
    }
  ];

  return (
    <section id="why-logistics" className="py-24 bg-slate-100">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold tracking-tight text-slate-900 font-display">
            Tu Logística en Piloto Automático
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex gap-4 items-start rounded-lg bg-white p-6 border border-slate-200"
              >
                <div className="rounded-lg bg-blue-100 p-3 shrink-0">
                  <Icon className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">
                    {feature.title}
                  </h3>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
