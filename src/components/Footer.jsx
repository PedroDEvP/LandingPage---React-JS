import { Waves, Mail, Phone, MapPin, Facebook, Instagram, Clock } from 'lucide-react';

const Footer = () => {
    return (
        <footer id="contact" className="bg-slate-950 pt-20 pb-10 border-t border-slate-800 text-slate-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

                    {/* Brand Info */}
                    <div className="space-y-6">
                        <div className="flex items-center gap-2">
                            <Waves className="h-8 w-8 text-pool-400" />
                            <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pool-400 to-aqua-400">
                                BeraK
                            </span>
                        </div>
                        <p className="text-sm leading-relaxed text-slate-400">
                            El mejor centro recreacional de Talara, Piura. Disfruta de piscina, restaurante y club campestre
                            en un ambiente ideal para toda la familia.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center hover:bg-pool-500 hover:text-white transition-colors">
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center hover:bg-pool-500 hover:text-white transition-colors">
                                <Instagram className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-bold text-white mb-6">Navegación</h4>
                        <ul className="space-y-3">
                            <li><a href="#home" className="hover:text-pool-400 transition-colors">Inicio</a></li>
                            <li><a href="#services" className="hover:text-pool-400 transition-colors">Nuestros Servicios</a></li>
                            <li><a href="#gallery" className="hover:text-pool-400 transition-colors">Galería</a></li>
                            <li><a href="#contact" className="hover:text-pool-400 transition-colors">Contacto</a></li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="text-lg font-bold text-white mb-6">Servicios</h4>
                        <ul className="space-y-3">
                            <li><span className="text-slate-400">Piscina</span></li>
                            <li><span className="text-slate-400">Restaurante</span></li>
                            <li><span className="text-slate-400">Club Campestre</span></li>
                            <li><span className="text-slate-400">Eventos Familiares</span></li>
                            <li><span className="text-slate-400">Área de Recreación</span></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-lg font-bold text-white mb-6">Contáctanos</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-pool-500 shrink-0 mt-0.5" />
                                <span>Zona Industrial s/n<br />Talara Alta, Piura, Perú</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="w-5 h-5 text-pool-500 shrink-0" />
                                <span>(073) 381911</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Clock className="w-5 h-5 text-pool-500 shrink-0" />
                                <span>Lun – Dom: 10:00 – 17:25</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="w-5 h-5 text-pool-500 shrink-0" />
                                <span>info@berak.pe</span>
                            </li>
                        </ul>
                    </div>

                </div>

                {/* Talara info banner */}
                <div className="mb-8 p-6 rounded-2xl bg-slate-900/50 border border-slate-800">
                    <p className="text-sm text-slate-400 text-center leading-relaxed">
                        📍 Ubicados en <strong className="text-slate-300">Talara, Piura</strong> — la ciudad del eterno sol en el norte del Perú.
                        Cerca de las playas de Lobitos, Cabo Blanco, El Ñuro y Máncora.
                        ¡Ven a disfrutar del clima cálido todo el año! ☀️
                    </p>
                </div>

                <div className="pt-8 border-t border-slate-800 text-center text-sm text-slate-500">
                    <p>&copy; {new Date().getFullYear()} Centro Recreacional BeraK — Talara, Piura. Todos los derechos reservados.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
