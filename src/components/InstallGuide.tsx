import React from 'react';
import { motion } from 'framer-motion';
import { Download, ShieldCheck, Play } from 'lucide-react';

const steps = [
    {
        icon: <Download className="w-8 h-8 text-white" />,
        title: "1. Descargar APK",
        desc: "Haz clic en el botón de descarga para obtener la última versión de AquiMismo.",
        color: "bg-primary"
    },
    {
        icon: <ShieldCheck className="w-8 h-8 text-white" />,
        title: "2. Permitir Instalación",
        desc: "Si tu teléfono te pregunta, permite la instalación de fuentes desconocidas. Es 100% seguro.",
        color: "bg-primary"
    },
    {
        icon: <Play className="w-8 h-8 text-white" />,
        title: "3. Instalar y Abrir",
        desc: "Sigue las instrucciones en pantalla, abre la app y ¡comienza a explorar tu ciudad!",
        color: "bg-primary"
    }
];

const InstallGuide: React.FC = () => {
    return (
        <section className="relative py-24 px-4 md:px-8 bg-white">
            <div className="container mx-auto text-center relative z-10">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl font-bold text-gray-900 mb-16"
                >
                    Cómo instalar <span className="text-primary">AquiMismo</span>
                </motion.h2>

                <div className="grid md:grid-cols-3 gap-8">
                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="p-8 flex flex-col items-center bg-gray-50 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-2 hover:border-[#D32F2F] transition-all duration-300 group"
                        >
                            <div className="w-16 h-16 rounded-2xl bg-[#D32F2F] flex items-center justify-center mb-6 shadow-lg shadow-red-200 group-hover:scale-110 transition-transform">
                                {step.icon}
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-4">{step.title}</h3>
                            <p className="text-gray-600 text-sm leading-relaxed">
                                {step.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default InstallGuide;
