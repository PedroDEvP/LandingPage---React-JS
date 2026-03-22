import { motion } from 'framer-motion';

import img2 from '../../foto2.webp';
import img3 from '../../foto3.webp';
import img4 from '../../foto4.webp';
import img5 from '../../foto5.webp';
import img6 from '../../foto6.webp';
import img7 from '../../foto7.webp';

const photos = [
    { id: 1, src: img2, alt: 'Piscina Principal BeraK', size: 'col-span-1 row-span-2' },
    { id: 2, src: img3, alt: 'Área de Recreación', size: 'col-span-1 row-span-1' },
    { id: 3, src: img4, alt: 'Vista del Club Campestre', size: 'col-span-1 row-span-1' },
    { id: 4, src: img5, alt: 'Diversión en Familia', size: 'col-span-2 row-span-1' },
    { id: 5, src: img6, alt: 'Nuestras Instalaciones', size: 'col-span-1 row-span-1' },
    { id: 6, src: img7, alt: 'Zona de Descanso', size: 'col-span-1 row-span-1' },
];

const Gallery = () => {
    return (
        <section id="gallery" className="py-24 bg-slate-900 relative overflow-hidden text-white">
            {/* Decorative background element */}
            <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-[800px] h-[800px] bg-pool-500/20 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/4 w-[600px] h-[600px] bg-aqua-500/20 rounded-full blur-[100px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                    <div className="max-w-2xl">
                        <h2 className="text-sm font-bold tracking-wider text-pool-400 uppercase mb-3">Galería</h2>
                        <h3 className="text-4xl font-extrabold sm:text-5xl mb-6">
                            Conoce Nuestras Instalaciones
                        </h3>
                        <p className="text-lg text-slate-400">
                            Descubre cada rincón de BeraK. Piscina, áreas verdes, restaurante y mucho más
                            en el mejor centro recreacional de Talara, Piura.
                        </p>
                    </div>
                    <a
                        href="#contact"
                        className="shrink-0 group flex items-center gap-2 border border-pool-400 hover:bg-pool-500 hover:border-pool-500 text-white px-6 py-3 rounded-full font-medium transition-colors"
                    >
                        Contáctanos
                    </a>
                </div>

                {/* Masonry-style CSS Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[250px]">
                    {photos.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-50px' }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className={`relative overflow-hidden rounded-2xl group cursor-pointer ${item.size}`}
                        >
                            <img
                                src={item.src}
                                alt={item.alt}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                            <div className="absolute bottom-0 left-0 p-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                                <p className="text-white font-semibold text-lg drop-shadow-md">{item.alt}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Gallery;
