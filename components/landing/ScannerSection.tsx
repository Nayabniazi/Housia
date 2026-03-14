'use client';

import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { Stagger, StaggerItem } from "@/components/ui/Stagger";
import { Zap } from "lucide-react";

export function ScannerSection() {
    return (
        <section id="scanner-technology" className="py-24 bg-white">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
                    <div className="order-2 lg:order-1">
                        <Reveal width="100%" delay={0.2} blur type="scale" duration={0.7}>
                            <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-gray-100 border border-gray-200 shadow-2xl">
                                <Image
                                    src="/images/scanner-operation.png"
                                    alt="Mano sosteniendo scanner de código de barras azul escaneando etiqueta en caja de cartón marrón en almacén - Operación de tecnología logística"
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 768px) 100vw, 50vw"
                                />
                            </div>
                        </Reveal>
                    </div>

                    <div className="order-1 lg:order-2 space-y-6">
                        <Reveal type="fade-right">
                            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl font-display">
                                Tecnología Integrada. <br />
                                Escaneo en Tiempo Real.
                            </h2>
                        </Reveal>

                        <Reveal delay={0.2} type="fade-right">
                            <p className="text-lg text-slate-700">
                                Nuestro sistema de escaneo automático garantiza que cada paquete sea procesado con precisión. Trazabilidad completa desde entrada hasta envío.
                            </p>
                        </Reveal>

                        <Stagger className="space-y-4" stagger={0.15}>
                            <StaggerItem>
                                <div className="flex gap-4 items-start">
                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100">
                                        <Zap className="h-5 w-5 text-blue-600" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-slate-900">Escaneo Instantáneo</h3>
                                        <p className="text-sm text-slate-600">Lectura de códigos en tiempo real</p>
                                    </div>
                                </div>
                            </StaggerItem>

                            <StaggerItem>
                                <div className="flex gap-4 items-start">
                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100">
                                        <Zap className="h-5 w-5 text-blue-600" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-slate-900">Trazabilidad Completa</h3>
                                        <p className="text-sm text-slate-600">Historial de cada envío documentado</p>
                                    </div>
                                </div>
                            </StaggerItem>

                            <StaggerItem>
                                <div className="flex gap-4 items-start">
                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100">
                                        <Zap className="h-5 w-5 text-blue-600" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-slate-900">Cero Errores</h3>
                                        <p className="text-sm text-slate-600">Precisión 99.2% en operaciones</p>
                                    </div>
                                </div>
                            </StaggerItem>
                        </Stagger>
                    </div>
                </div>
            </div>
        </section>
    );
}
