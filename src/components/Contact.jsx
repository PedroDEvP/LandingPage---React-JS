import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Mail, Send } from 'lucide-react';

const Contact = () => {
    const phoneNumber = '5173381911';
    const whatsappMessage = encodeURIComponent('¡Hola BeraK! Me gustaría hacer una consulta.');

    return (
        <section id="contact" className="py-24 bg-slate-900 relative overflow-hidden text-white">
            {/* Decorative */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-pool-500/10 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-aqua-500/10 rounded-full blur-[80px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-sm font-bold tracking-wider text-pool-400 uppercase mb-3">Contacto</h2>
                    <h3 className="text-4xl font-extrabold sm:text-5xl mb-6">
                        ¿Listo para Visitarnos?
                    </h3>
                    <p className="text-lg text-slate-400">
                        Encuéntranos en Talara Alta o comunícate con nosotros para cualquier consulta.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

                    {/* Info + Map */}
                    <div className="space-y-8">
                        {/* Contact cards */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {[
                                { icon: <MapPin className="w-5 h-5" />, title: 'Ubicación', info: 'Zona Industrial s/n, Talara Alta, Piura' },
                                { icon: <Phone className="w-5 h-5" />, title: 'Teléfono', info: '(073) 381911' },
                                { icon: <Clock className="w-5 h-5" />, title: 'Horario', info: 'Lun – Dom: 10:00 – 17:25' },
                                { icon: <Mail className="w-5 h-5" />, title: 'Email', info: 'info@berak.pe' },
                            ].map((item, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: index * 0.1 }}
                                    className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-5"
                                >
                                    <div className="w-10 h-10 rounded-lg bg-pool-500/20 flex items-center justify-center text-pool-400 mb-3">
                                        {item.icon}
                                    </div>
                                    <h4 className="font-semibold text-white text-sm mb-1">{item.title}</h4>
                                    <p className="text-slate-400 text-sm">{item.info}</p>
                                </motion.div>
                            ))}
                        </div>

                        {/* Google Maps Embed */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="rounded-2xl overflow-hidden border border-slate-700/50 shadow-xl"
                        >
                            <iframe
                                title="Ubicación BeraK - Talara"
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3968.9!2d-81.27!3d-4.58!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sTalara%2C+Piura!5e0!3m2!1ses!2spe!4v1"
                                width="100%"
                                height="250"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                className="w-full"
                            />
                        </motion.div>
                    </div>

                    {/* Contact Form with WhatsApp */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8"
                    >
                        <h4 className="text-2xl font-bold mb-2">Envíanos un Mensaje</h4>
                        <p className="text-slate-400 text-sm mb-8">
                            Completa el formulario y te contactaremos por WhatsApp lo antes posible.
                        </p>

                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                const formData = new FormData(e.target);
                                const name = formData.get('name');
                                const message = formData.get('message');
                                const whatsappText = encodeURIComponent(
                                    `¡Hola BeraK! Soy ${name}. ${message}`
                                );
                                window.open(`https://wa.me/${phoneNumber}?text=${whatsappText}`, '_blank');
                            }}
                            className="space-y-5"
                        >
                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-2">Nombre</label>
                                <input
                                    type="text"
                                    name="name"
                                    required
                                    placeholder="Tu nombre completo"
                                    className="w-full bg-slate-900/50 border border-slate-600/50 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-pool-500 focus:border-transparent transition-all"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-2">Teléfono</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    placeholder="Tu número de celular"
                                    className="w-full bg-slate-900/50 border border-slate-600/50 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-pool-500 focus:border-transparent transition-all"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-2">Mensaje</label>
                                <textarea
                                    name="message"
                                    required
                                    rows={4}
                                    placeholder="¿En qué podemos ayudarte? Consultas, reservas, eventos..."
                                    className="w-full bg-slate-900/50 border border-slate-600/50 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-pool-500 focus:border-transparent transition-all resize-none"
                                />
                            </div>
                            <button
                                type="submit"
                                className="w-full group flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white px-6 py-4 rounded-xl font-semibold text-lg transition-all shadow-lg shadow-green-500/20 hover:shadow-green-500/40"
                            >
                                <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                Enviar por WhatsApp
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
