'use client';

import { Reveal } from "@/components/ui/Reveal";
import { Stagger, StaggerItem } from "@/components/ui/Stagger";

export function Integrations() {

  const partners = [
    { name: "Mercado Libre", logo:  "/logos/freemarket.png", width: 150, height: 80 }, 
    { name: "Mercado Libre Flex", logo:  "/logos/mercado.png", width: 140, height: 70 },
    { name: "Tiendanube", logo: "/logos/tiendanube.png", width: 130, height: 80 },
    { name: "Shopify", logo: "/logos/shopify.png", width: 50, height: 10 },
    { name: "VTEX", logo: "/logos/vertex.png", width: 150, height: 80 },
    { name: "Andreani", logo: "/logos/andreani.png", width: 140, height: 80 },
    { name: "OCASA", logo: "/logos/ocasa.png", width: 130, height: 70 },
    { name: "Correo Argentino", logo:"/logos/post.png", width: 90, height: 50 },
  ];

  return (
    <section id="integrations" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">

        <div className="text-center mb-14">
          <Reveal width="100%" type="fade-down">
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl font-display">
              Nos integramos con tu ecosistema de venta
            </h2>
          </Reveal>

          <Reveal width="100%" delay={0.2} type="fade">
            <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
              Conectamos tu operación logística con tus plataformas de venta preferidas.
            </p>
          </Reveal>
        </div>

        <Stagger
          className="grid grid-cols-2 gap-8 md:grid-cols-4"
          stagger={0.08}
        >
          {partners.map((partner, index) => (
            <StaggerItem key={index}>
              <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col items-center shadow-sm">

                {/* Width & Height adjustable from array */}
                <img
                  src={partner.logo}
                  alt={partner.name}
                  width={partner.width}
                  height={partner.height}
                  className="object-contain mb-3"
                />

                <p className="text-sm font-medium text-slate-700 text-center">
                  {partner.name}
                </p>

              </div>
            </StaggerItem>
          ))}
        </Stagger>

      </div>
    </section>
  );
}