import { motion } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';
import heroBg from '../../fondo.png';

const Hero = () => {
    return (
        <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
            {/* Background Image & Overlay */}
            <div className="absolute inset-0 z-0">
                <img
                    src={heroBg}
                    alt="Centro Recreacional BeraK - Talara"
                    className="w-full h-full object-cover scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-pool-950/90 via-pool-900/70 to-transparent mix-blend-multiply" />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-900/90" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
                <div className="max-w-3xl">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="flex items-center gap-2 mb-4">
                            <MapPin className="h-5 w-5 text-pool-300" />
                            <span className="text-pool-300 font-medium text-sm tracking-wider uppercase">Talara, Piura — Perú</span>
                        </div>
                        <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
                            Centro Recreacional <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pool-300 to-aqua-200">
                                BeraK
                            </span>
                        </h1>
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl leading-relaxed"
                    >
                        El mejor centro recreacional de Talara. Disfruta de nuestra piscina, restaurante y club campestre
                        en un ambiente ideal para toda la familia. ¡Tu oasis en el norte del Perú!
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="flex flex-col sm:flex-row gap-4"
                    >
                        <a
                            href="#services"
                            className="group flex items-center justify-center gap-2 bg-pool-500 hover:bg-pool-600 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all shadow-lg shadow-pool-500/30 hover:shadow-pool-500/50 hover:-translate-y-1"
                        >
                            Nuestros Servicios
                            <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                        </a>
                        <a
                            href="#gallery"
                            className="glass hover:bg-white/20 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all hover:-translate-y-1 text-center"
                        >
                            Ver Galería
                        </a>
                    </motion.div>

                    {/* Quick Info Badges */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="mt-12 flex flex-wrap gap-4"
                    >
                        <div className="glass rounded-full px-4 py-2 text-sm text-white flex items-center gap-2">
                            🕐 Lunes a Domingo: 10:00 – 17:25
                        </div>
                        <div className="glass rounded-full px-4 py-2 text-sm text-white flex items-center gap-2">
                            📍 Zona Industrial, Talara Alta
                        </div>
                        <div className="glass rounded-full px-4 py-2 text-sm text-white flex items-center gap-2">
                            📞 (073) 381911
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Decorative Wave/Gradient at bottom */}
            <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-slate-50 to-transparent z-10 pointer-events-none" />
        </section>
    );
};

export default Hero;
