import { useState, useEffect } from 'react';
import { Menu, X, Waves } from 'lucide-react';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Inicio', href: '#home' },
        { name: 'Nosotros', href: '#about' },
        { name: 'Servicios', href: '#services' },
        { name: 'Galería', href: '#gallery' },
        { name: 'Contacto', href: '#contact' },
    ];

    return (
        <nav
            className={`fixed w-full z-50 transition-all duration-300 ${isScrolled
                    ? 'glass-dark py-3 shadow-lg'
                    : 'bg-transparent py-5'
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center">
                    {/* Logo */}
                    <a href="#home" className="flex items-center gap-2 cursor-pointer">
                        <Waves className="h-8 w-8 text-pool-400 drop-shadow-md" />
                        <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pool-200 to-aqua-300">
                            BeraK
                        </span>
                    </a>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className={`text-sm font-medium transition-colors hover:text-pool-300 ${isScrolled ? 'text-slate-200' : 'text-white'
                                    } drop-shadow-sm`}
                            >
                                {link.name}
                            </a>
                        ))}
                        <a
                            href="#contact"
                            className="bg-pool-500 hover:bg-pool-600 text-white px-6 py-2 rounded-full font-medium transition-colors shadow-lg shadow-pool-500/30"
                        >
                            Visítanos
                        </a>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className={`${isScrolled ? 'text-slate-200' : 'text-white'
                                } hover:text-pool-300 transition-colors`}
                        >
                            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Nav Dropdown */}
            {isMobileMenuOpen && (
                <div className="md:hidden absolute top-full left-0 w-full glass-dark border-t border-white/10 shadow-xl">
                    <div className="px-4 pt-2 pb-6 space-y-2">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="block px-3 py-3 text-base font-medium text-slate-200 hover:text-pool-300 hover:bg-white/5 rounded-lg transition-colors"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                {link.name}
                            </a>
                        ))}
                        <a
                            href="#contact"
                            className="block w-full mt-4 bg-pool-500 hover:bg-pool-600 text-white px-6 py-3 rounded-xl font-medium transition-colors text-center"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            Visítanos
                        </a>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
