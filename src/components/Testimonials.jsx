import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
    {
        name: 'María García',
        role: 'Mamá de familia',
        text: 'BeraK es el lugar perfecto para pasar el fin de semana con los niños. La piscina es limpia, el personal muy amable y la comida del restaurante es deliciosa. ¡Siempre volvemos!',
        rating: 5,
    },
    {
        name: 'Carlos Mendoza',
        role: 'Empresario local',
        text: 'Celebré el cumpleaños de mi hija aquí y todo salió espectacular. Las instalaciones son amplias, bonitas y el servicio fue de primera. Muy recomendado para eventos.',
        rating: 5,
    },
    {
        name: 'Ana Rodríguez',
        role: 'Profesora',
        text: 'Vengo con mis alumnos cada verano para paseos recreacionales. BeraK tiene todo: piscina segura, áreas verdes y restaurante con menús accesibles. El mejor de Talara.',
        rating: 5,
    },
    {
        name: 'José Sánchez',
        role: 'Turista de Lima',
        text: 'Encontramos BeraK buscando qué hacer en Talara y fue una grata sorpresa. Después de visitar las playas de Máncora, vinimos a refrescarnos aquí. ¡Excelente lugar!',
        rating: 4,
    },
];

const Testimonials = () => {
    return (
        <section className="py-24 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden">
            {/* Decorative */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-pool-100/40 rounded-full blur-[100px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-sm font-bold tracking-wider text-pool-600 uppercase mb-3">Testimonios</h2>
                    <h3 className="text-4xl font-extrabold text-slate-900 sm:text-5xl mb-6">
                        Lo que Dicen Nuestros Visitantes
                    </h3>
                    <p className="text-lg text-slate-600">
                        Miles de familias ya han disfrutado de BeraK. Aquí te compartimos algunas de sus experiencias.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="relative bg-white rounded-2xl p-8 shadow-xl shadow-slate-200/50 border border-slate-100/50 hover:shadow-2xl transition-shadow duration-300"
                        >
                            {/* Quote icon */}
                            <Quote className="absolute top-6 right-6 w-10 h-10 text-pool-100" />

                            {/* Stars */}
                            <div className="flex gap-1 mb-4">
                                {[...Array(5)].map((_, i) => (
                                    <Star
                                        key={i}
                                        className={`w-5 h-5 ${i < testimonial.rating ? 'text-amber-400 fill-amber-400' : 'text-slate-200'
                                            }`}
                                    />
                                ))}
                            </div>

                            <p className="text-slate-700 leading-relaxed mb-6 italic">
                                "{testimonial.text}"
                            </p>

                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-pool-400 to-aqua-400 flex items-center justify-center text-white font-bold text-lg">
                                    {testimonial.name.charAt(0)}
                                </div>
                                <div>
                                    <p className="font-semibold text-slate-900">{testimonial.name}</p>
                                    <p className="text-sm text-slate-500">{testimonial.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
