import React from 'react';
import { motion } from 'framer-motion';
import { Download } from 'lucide-react';

const Hero: React.FC = () => {
    return (
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-24 pb-10 px-4 md:px-8 bg-gradient-to-b from-white to-gray-50">
            <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">

                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-left space-y-6"
                >
                    <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-gray-900 leading-[1.1]">
                        Tu Mercado Local <br />
                        <span className="text-primary">En Tiempo Real.</span>
                    </h1>

                    <p className="text-lg md:text-xl text-gray-600 max-w-lg">
                        Descubre productos y servicios a tu alrededor. Navega el mapa, encuentra lo que necesitas y contacta directamente con vendedores en tu zona.
                    </p>

                    <motion.a
                        href="https://drive.google.com/file/d/1Se3LY7Tzl3KRQkgiLJX8ZoH7MBhf2LPF/view?usp=sharing"
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="group relative inline-flex items-center gap-3 px-8 py-4 bg-[#D32F2F] hover:bg-red-700 text-white font-bold rounded-full text-lg shadow-lg shadow-red-500/30 transition-all duration-300 animate-pulse-slow"
                    >
                        <Download className="w-6 h-6" />
                        <span>Descargar APK</span>
                    </motion.a>

                    <div className="flex items-center gap-4 text-sm text-gray-500 mt-6">
                        <div className="flex -space-x-2">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center overflow-hidden">
                                    <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="user" className="w-full h-full object-cover" />
                                </div>
                            ))}
                        </div>
                        <span>+10k usuarios confían en nosotros</span>
                    </div>
                </motion.div>

                {/* Visual / Mockup */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    className="relative flex justify-center items-center h-[600px] md:h-[800px]"
                >
                    {/* Phone Mockup Representation */}
                    <motion.div
                        animate={{ y: [0, -15, 0] }}
                        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                        className="relative z-20 w-[320px] h-[650px] bg-black rounded-[3rem] border-8 border-gray-900 shadow-2xl overflow-hidden glass"
                    >
                        {/* Screen Content - Using actual screenshot if available */}
                        <div className="w-full h-full bg-white relative overflow-hidden">
                            {/* Try to load the map screenshot, fallback to abstract */}
                            <img
                                src="/screenshots/map.png"
                                alt="App Screenshot"
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                    e.currentTarget.style.display = 'none';
                                    // Fallback UI or simple div
                                }}
                            />
                            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/50 to-transparent pointer-events-none"></div>
                        </div>
                    </motion.div>

                    {/* Shapes background */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl -z-10"></div>
                    <div className="absolute top-1/4 right-0 w-[300px] h-[300px] bg-accent/10 rounded-full blur-3xl -z-10"></div>
                </motion.div>

            </div>
        </section>
    );
};

export default Hero;
