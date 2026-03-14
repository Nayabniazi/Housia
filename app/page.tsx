import { Hero } from "@/components/landing/Hero";
import { EmpathyMirror } from "@/components/landing/EmpathyMirror";
import { Integrations } from "@/components/landing/Integrations";
import { ScannerSection } from "@/components/landing/ScannerSection";
import { PackingSection } from "@/components/landing/PackingSection";
import dynamic from 'next/dynamic';
import { CaptureForm } from "@/components/landing/CaptureForm";
import { WhatsAppWidget } from "@/components/landing/WhatsAppWidget";
import { MedicalEvaluation } from "@/components/landing/MedicalEvaluation";
import { WhyBaDog } from "@/components/landing/WhyBaDog";

// Lazy load below-the-fold components
const ScienceMechanism = dynamic(() => import('@/components/landing/ScienceMechanism').then(mod => mod.ScienceMechanism), {
  loading: () => <div className="h-96 w-full bg-white animate-pulse" />
});

const SuccessCases = dynamic(() => import('@/components/landing/SuccessCases').then(mod => mod.SuccessCases), {
  loading: () => <div className="h-96 w-full bg-green-50 animate-pulse" />
});

const Authority = dynamic(() => import('@/components/landing/Authority').then(mod => mod.Authority), {
  loading: () => <div className="h-40 w-full bg-white animate-pulse" />
});


export default function LandingPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 via-slate-50 to-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LogisticsService",
            "name": "HOUSIA - Tu Logística Técnificada",
            "description": "Soluciones de logística automática para vendedores de Mercado Libre y Tiendanube. Housing, picking y packing especializado con integración 100% automática.",
            "image": "https://housia.com/images/logo.jpg",
            "@id": "https://housia.com",
            "url": "https://housia.com",
            "telephone": "+524772492828",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "México",
              "addressCountry": "MX"
            },
            "priceRange": "$$",
            "openingHoursSpecification": [
              {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
                "opens": "00:00",
                "closes": "23:59"
              }
            ],
            "sameAs": [
              "https://www.facebook.com/housia",
              "https://www.instagram.com/housia"
            ]
          })
        }}
      />
      {/* Critical Path: Loaded Immediately */}
      <Hero />
      <EmpathyMirror />
      <Integrations />
      <ScannerSection />
      <PackingSection />

      {/* Deferred Loading */}
      <ScienceMechanism />
      <MedicalEvaluation />
      <WhyBaDog />
      <SuccessCases />
      <Authority />
      <CaptureForm />
      <WhatsAppWidget />

      {/* Simple Footer */}
      <footer className="bg-slate-900 border-t border-slate-700 py-12 text-center text-slate-300 text-sm">
        <div className="container mx-auto px-4">
          <p>© {new Date().getFullYear()} HOUSIA - Fulfillment Boutique Tecnificado. Todos los derechos reservados.</p>
        </div>
      </footer>
    </main>
  );
}
