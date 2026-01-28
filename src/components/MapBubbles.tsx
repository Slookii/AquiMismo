import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, PenTool, Wrench, Store, Map as MapIcon } from 'lucide-react';

const MapBubbles: React.FC = () => {
    return (
        <section className="relative py-24 px-4 md:px-8 overflow-hidden bg-white">
            <div className="container mx-auto grid md:grid-cols-2 gap-16 items-center">

                {/* Text Area */}
                <div className="order-2 md:order-1 space-y-8 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-bold text-sm mb-4">
                            Navegación Visual
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                            El Mapa es tu <br />
                            <span className="text-primary">Nuevo Catálogo.</span>
                        </h2>
                        <p className="text-gray-600 text-lg leading-relaxed">
                            Olvida las listas aburridas. En AquiMismo, ves los productos y servicios como iconos flotantes en un mapa real.
                            Electricistas, albañiles, o esa oferta de panadería... todo está donde debe estar: cerca de ti.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-2 gap-6">
                        <div className="p-4 rounded-xl bg-gray-50 border border-gray-100">
                            <ShoppingBag className="w-8 h-8 text-primary mb-3" />
                            <h4 className="font-bold text-gray-900">Productos</h4>
                            <p className="text-sm text-gray-500">Encuentra ofertas locales al instante.</p>
                        </div>
                        <div className="p-4 rounded-xl bg-gray-50 border border-gray-100">
                            <PenTool className="w-8 h-8 text-accent mb-3" />
                            <h4 className="font-bold text-gray-900">Servicios</h4>
                            <p className="text-sm text-gray-500">Contacta profesionales confiables.</p>
                        </div>
                    </div>
                </div>

                {/* Visual Area */}
                <div className="order-1 md:order-2 relative h-[500px] rounded-3xl overflow-hidden shadow-2xl bg-[#f3f4f6] group border-4 border-white">
                    {/* City Map Background */}
                    <div className="absolute inset-0">
                        <img
                            src="/src/assets/city-map.svg"
                            alt="City Map"
                            className="w-full h-full object-cover"
                        />
                    </div>

                    {/* Gradient Overlay for depth */}
                    <div className="absolute inset-0 bg-gradient-to-t from-white/60 via-transparent to-white/30"></div>

                    {/* Floating Custom App Icons - White with Color */}
                    {[
                        {
                            icon: <Wrench className="w-full h-full text-[#D32F2F]" strokeWidth={2.5} />,
                            borderColor: 'border-[#D32F2F]',
                            shadow: 'shadow-red-200',
                            top: '20%',
                            left: '25%',
                            delay: 0
                        },
                        {
                            icon: <ShoppingBag className="w-full h-full text-green-600" strokeWidth={2.5} />,
                            borderColor: 'border-green-500',
                            shadow: 'shadow-green-200',
                            top: '50%',
                            left: '50%',
                            delay: 1.5
                        },
                        {
                            icon: <Store className="w-full h-full text-blue-600" strokeWidth={2.5} />,
                            borderColor: 'border-blue-500',
                            shadow: 'shadow-blue-200',
                            top: '70%',
                            left: '75%',
                            delay: 0.8
                        },
                        {
                            icon: <MapIcon className="w-full h-full text-orange-500" strokeWidth={2.5} />,
                            borderColor: 'border-orange-500',
                            shadow: 'shadow-orange-200',
                            top: '30%',
                            left: '80%',
                            delay: 2
                        },
                    ].map((item, i) => (
                        <motion.div
                            key={i}
                            className="absolute flex flex-col items-center justify-center z-20"
                            style={{
                                top: item.top,
                                left: item.left
                            }}
                            initial={{ scale: 0, opacity: 0, y: 20 }}
                            whileInView={{ scale: 1, opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.2 }}
                        >
                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{
                                    duration: 3,
                                    repeat: Infinity,
                                    delay: item.delay,
                                    ease: "easeInOut"
                                }}
                            >
                                {/* Icon Container - White with Color Border */}
                                <div className={`w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-lg ${item.shadow} border-[3px] ${item.borderColor} cursor-pointer hover:scale-110 transition-transform`}>
                                    <div className="w-7 h-7">
                                        {item.icon}
                                    </div>
                                </div>
                            </motion.div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default MapBubbles;
