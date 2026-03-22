import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { Waves, Award, Users, Calendar } from 'lucide-react';
import aboutImg from '../../foto6.webp';

const CountUp = ({ end, duration = 2, suffix = '' }) => {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    useEffect(() => {
        if (!isInView) return;
        let startTime;
        const animate = (currentTime) => {
            if (!startTime) startTime = currentTime;
            const progress = Math.min((currentTime - startTime) / (duration * 1000), 1);
            setCount(Math.floor(progress * end));
            if (progress < 1) requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
    }, [isInView, end, duration]);

    return <span ref={ref}>{count}{suffix}</span>;
};

const stats = [
    { icon: <Users className="w-6 h-6" />, value: 5000, suffix: '+', label: 'Visitantes al año' },
    { icon: <Calendar className="w-6 h-6" />, value: 15, suffix: '+', label: 'Años de experiencia' },
    { icon: <Award className="w-6 h-6" />, value: 100, suffix: '%', label: 'Satisfacción' },
    { icon: <Waves className="w-6 h-6" />, value: 365, suffix: '', label: 'Días de sol al año' },
];

const About = () => {
    return (
        <section id="about" className="py-24 bg-white relative overflow-hidden">
            {/* Decorative blobs */}
            <div className="absolute top-20 -left-32 w-64 h-64 bg-pool-200/30 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-20 -right-32 w-64 h-64 bg-aqua-200/30 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* Image Column */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="relative"
                    >
                        <div className="rounded-3xl overflow-hidden shadow-2xl shadow-pool-500/20">
                            <img src={aboutImg} alt="Instalaciones BeraK" className="w-full h-[500px] object-cover" />
                        </div>
                        {/* Floating badge */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                            className="absolute -bottom-6 -right-6 bg-pool-500 text-white rounded-2xl p-6 shadow-xl shadow-pool-500/30"
                        >
                            <p className="text-4xl font-bold">15+</p>
                            <p className="text-sm text-pool-100">Años sirviendo<br />a Talara</p>
                        </motion.div>
                    </motion.div>

                    {/* Text Column */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-sm font-bold tracking-wider text-pool-600 uppercase mb-3">Sobre Nosotros</h2>
                        <h3 className="text-4xl font-extrabold text-slate-900 sm:text-5xl mb-6">
                            El Corazón Recreativo de Talara
                        </h3>
                        <p className="text-lg text-slate-600 leading-relaxed mb-6">
                            <strong>BeraK</strong> es el centro recreacional más querido de Talara, Piura.
                            Ubicados en la Zona Industrial de Talara Alta, hemos sido durante más de 15 años
                            el lugar favorito de las familias talareñas para disfrutar, relajarse y crear recuerdos inolvidables.
                        </p>
                        <p className="text-lg text-slate-600 leading-relaxed mb-8">
                            Contamos con una amplia piscina de agua cristalina, un restaurante con lo mejor de la
                            gastronomía norteña y piurana, y extensas áreas verdes perfectas para eventos y celebraciones.
                            Todo bajo el eterno sol de Talara, con temperaturas cálidas durante todo el año.
                        </p>

                        <div className="grid grid-cols-2 gap-6">
                            {stats.map((stat, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: index * 0.1 }}
                                    className="flex items-center gap-4"
                                >
                                    <div className="w-12 h-12 rounded-xl bg-pool-50 flex items-center justify-center text-pool-500 shrink-0">
                                        {stat.icon}
                                    </div>
                                    <div>
                                        <p className="text-2xl font-bold text-slate-900">
                                            <CountUp end={stat.value} suffix={stat.suffix} />
                                        </p>
                                        <p className="text-sm text-slate-500">{stat.label}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
