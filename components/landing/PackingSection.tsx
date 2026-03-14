'use client';

import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { Stagger, StaggerItem } from "@/components/ui/Stagger";
import { Package } from "lucide-react";

export function PackingSection() {
    return (
        <section id="packing-process" className="py-24 bg-slate-50">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
                    <div>
                        <Reveal width="100%" delay={0.2} blur type="scale" duration={0.7}>
                            <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-gray-100 border border-gray-200 shadow-2xl">
                                <Image
                                    src="/images/box-sealing.png"
                                    alt="Dos manos aplicando cinta de seguridad amarilla sellando bordes de caja de cartón de e-commerce en mesa de empaque - Operación de embalaje profesional"
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 768px) 100vw, 50vw"
                                />
                            </div>
                        </Reveal>
                    </div>

                    <div className="space-y-6">
                        <Reveal type="fade-left">
                            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl font-display">
                                Embalaje Profesional. <br />
                                Seguridad Garantizada.
                            </h2>
                        </Reveal>

                        <Reveal delay={0.2} type="fade-left">
                            <p className="text-lg text-slate-700">
                                Cada paquete es sellado con nuestro protocolo de calidad. Cinta de seguridad de color diferente para máxima trazabilidad y protección.
                            </p>
                        </Reveal>

                        <Stagger className="space-y-4" stagger={0.15}>
                            <StaggerItem>
                                <div className="flex gap-4 items-start">
                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100">
                                        <Package className="h-5 w-5 text-blue-600" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-slate-900">Sellado Seguro</h3>
                                        <p className="text-sm text-slate-600">Cinta de seguridad profesional en todos los envíos</p>
                                    </div>
                                </div>
                            </StaggerItem>

                            <StaggerItem>
                                <div className="flex gap-4 items-start">
                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100">
                                        <Package className="h-5 w-5 text-blue-600" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-slate-900">Control de Calidad</h3>
                                        <p className="text-sm text-slate-600">Inspección visual antes del envío</p>
                                    </div>
                                </div>
                            </StaggerItem>

                            <StaggerItem>
                                <div className="flex gap-4 items-start">
                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100">
                                        <Package className="h-5 w-5 text-blue-600" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-slate-900">Trazabilidad Visual</h3>
                                        <p className="text-sm text-slate-600">Identificación clara en cada embalaje</p>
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
