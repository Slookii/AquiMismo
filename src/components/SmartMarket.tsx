import React from 'react';
import { motion } from 'framer-motion';
import { Radar, Target, Map, Wrench, ShoppingBag, Store } from 'lucide-react';

const SmartMarket: React.FC = () => {
    return (
        <section className="relative py-24 px-4 md:px-8 bg-gray-50">
            <div className="container mx-auto grid md:grid-cols-2 gap-16 items-center">

                {/* Visual Radar */}
                <div className="relative h-[450px] flex items-center justify-center bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 group">

                    {/* Radar Animation Layer */}
                    <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">

                        {/* Rippling Circles (The "Fluid" effect) */}
                        {[1, 2, 3].map((i) => (
                            <motion.div
                                key={i}
                                className="absolute border border-primary/20 rounded-full bg-primary/5"
                                style={{ width: '300px', height: '300px' }}
                                initial={{ scale: 0.5, opacity: 0 }}
                                animate={{ scale: [0.8, 1.5], opacity: [0.5, 0] }}
                                transition={{
                                    duration: 3,
                                    repeat: Infinity,
                                    delay: i * 1,
                                    ease: "easeOut"
                                }}
                            />
                        ))}

                        {/* Spinning Radar Beam */}
                        <motion.div
                            className="absolute w-[400px] h-[400px] rounded-full bg-gradient-to-t from-transparent via-transparent to-primary/20"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                            style={{ clipPath: 'polygon(50% 50%, 40% 0, 60% 0)' }} // A more defined beam sector
                        />

                        {/* Center Dot */}
                        <div className="absolute w-4 h-4 bg-primary rounded-full shadow-[0_0_15px_#D32F2F] z-10"></div>

                        {/* Floating Custom App Icons - White with Color */}
                        {[
                            {
                                icon: <Wrench className="w-full h-full text-[#D32F2F]" strokeWidth={2.5} />,
                                label: 'Servicio',
                                borderColor: 'border-[#D32F2F]',
                                shadow: 'shadow-red-200',
                                top: '20%',
                                left: '45%',
                                delay: 0
                            },
                            {
                                icon: <ShoppingBag className="w-full h-full text-green-600" strokeWidth={2.5} />,
                                label: 'Producto',
                                borderColor: 'border-green-500',
                                shadow: 'shadow-green-200',
                                top: '35%',
                                left: '70%',
                                delay: 1.5
                            },
                            {
                                icon: <Store className="w-full h-full text-blue-600" strokeWidth={2.5} />,
                                label: 'Negocio',
                                borderColor: 'border-blue-500',
                                shadow: 'shadow-blue-200',
                                top: '70%',
                                left: '30%',
                                delay: 0.8
                            },
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                className="absolute flex flex-col items-center justify-center z-20"
                                style={{
                                    top: item.top,
                                    left: item.left
                                }}
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{ scale: [0, 1, 1], opacity: [0, 1, 0] }}
                                transition={{
                                    duration: 4,
                                    repeat: Infinity,
                                    delay: item.delay,
                                    ease: "easeInOut"
                                }}
                            >
                                {/* Icon Container - White with Color Border */}
                                <div className={`w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg ${item.shadow} border-[3px] ${item.borderColor}`}>
                                    <div className="w-8 h-8">
                                        {item.icon}
                                    </div>
                                </div>

                                {/* Label */}
                                <div className="mt-2 px-3 py-1 bg-black/80 text-white text-xs font-bold rounded-full shadow-md backdrop-blur-sm">
                                    {item.label}
                                </div>
                            </motion.div>
                        ))}
                    </div>

                </div>

                {/* Text Content */}
                <div className="space-y-6 text-left relative z-10">
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="flex items-center gap-3 mb-2">
                            <Radar className="text-primary w-6 h-6" />
                            <span className="text-primary font-bold tracking-widest text-sm uppercase">GPS Smart Filter</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                            Mercado Inteligente. <br />
                            <span className="text-primary">Solo lo Relevante.</span>
                        </h2>
                        <p className="text-gray-600 text-lg leading-relaxed">
                            Sin envíos costosos ni esperas eternas. AquiMismo usa tu ubicación GPS precisa para mostrarte lo que está físicamente cerca de ti.
                            Si está en el mapa, está disponible ahora mismo.
                        </p>

                        <ul className="space-y-4 mt-8">
                            {[
                                { text: 'Algoritmo de proximidad', icon: <Target className="w-5 h-5 text-primary" /> },
                                { text: 'Seguimiento en tiempo real', icon: <Map className="w-5 h-5 text-primary" /> },
                                { text: 'Zonas seguras destacadas', icon: <Radar className="w-5 h-5 text-primary" /> }
                            ].map((item, idx) => (
                                <li key={idx} className="flex items-center gap-4 text-gray-700 bg-white p-3 rounded-lg shadow-sm border border-gray-100">
                                    <div className="bg-primary/10 p-2 rounded-full">
                                        {item.icon}
                                    </div>
                                    <span className="font-medium">{item.text}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                </div>

            </div>
        </section>
    );
};

export default SmartMarket;
