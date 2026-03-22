import { motion } from 'framer-motion';
import { Waves, UtensilsCrossed, TreePalm, Users, Sun, Dumbbell } from 'lucide-react';

const services = [
    {
        title: 'Piscina',
        description: 'Disfruta de nuestra amplia piscina con agua cristalina, perfecta para refrescarte bajo el sol talareño durante todo el año.',
        icon: <Waves className="w-8 h-8 text-pool-400" />,
    },
    {
        title: 'Restaurante',
        description: 'Saborea la mejor gastronomía del norte peruano. Platos criollos, mariscos frescos y bebidas refrescantes en un ambiente acogedor.',
        icon: <UtensilsCrossed className="w-8 h-8 text-pool-400" />,
    },
    {
        title: 'Club Campestre',
        description: 'Amplias áreas verdes y espacios al aire libre para relajarte, celebrar eventos o simplemente disfrutar de la naturaleza.',
        icon: <TreePalm className="w-8 h-8 text-pool-400" />,
    },
    {
        title: 'Eventos Familiares',
        description: 'El lugar ideal para cumpleaños, reuniones familiares y celebraciones. Contamos con espacios privados y servicio personalizado.',
        icon: <Users className="w-8 h-8 text-pool-400" />,
    },
    {
        title: 'Área de Recreación',
        description: 'Juegos y actividades para niños y adultos. Pasa un día inolvidable con toda la familia en nuestras instalaciones.',
        icon: <Dumbbell className="w-8 h-8 text-pool-400" />,
    },
    {
        title: 'Clima Ideal',
        description: 'Talara goza de sol todo el año con temperaturas de 29°C a 32°C. El destino perfecto para disfrutar al máximo cada visita.',
        icon: <Sun className="w-8 h-8 text-pool-400" />,
    },
];

const Services = () => {
    return (
        <section id="services" className="py-24 bg-slate-50 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-sm font-bold tracking-wider text-pool-600 uppercase mb-3">Nuestros Servicios</h2>
                    <h3 className="text-4xl font-extrabold text-slate-900 sm:text-5xl mb-6">
                        Todo lo que Necesitas para Disfrutar
                    </h3>
                    <p className="text-lg text-slate-600">
                        En BeraK te ofrecemos una experiencia completa de recreación y entretenimiento
                        para toda la familia en el corazón de Talara.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            whileHover={{ y: -10 }}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true, margin: '-50px' }}
                            transition={{ duration: 0.4, delay: index * 0.1 }}
                            className="bg-white rounded-2xl p-8 shadow-xl shadow-slate-200/50 border border-slate-100/50 hover:shadow-2xl hover:shadow-pool-500/10 transition-shadow duration-300"
                        >
                            <div className="w-16 h-16 rounded-xl bg-pool-50 flex items-center justify-center mb-6">
                                {service.icon}
                            </div>
                            <h4 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h4>
                            <p className="text-slate-600 leading-relaxed">
                                {service.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
