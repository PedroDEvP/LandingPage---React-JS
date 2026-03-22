import { MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

const WhatsAppButton = () => {
    const [isHovered, setIsHovered] = useState(false);
    const phoneNumber = '5173381911'; // Peru country code + number
    const message = encodeURIComponent('¡Hola! Me gustaría obtener más información sobre BeraK Centro Recreacional. 🏊‍♂️');
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

    return (
        <div className="fixed bottom-6 right-6 z-50">
            <AnimatePresence>
                {isHovered && (
                    <motion.div
                        initial={{ opacity: 0, x: 10, scale: 0.9 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, x: 10, scale: 0.9 }}
                        className="absolute bottom-full right-0 mb-3 whitespace-nowrap bg-white text-slate-800 px-4 py-2 rounded-xl shadow-lg text-sm font-medium"
                    >
                        ¡Escríbenos por WhatsApp! 💬
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center justify-center w-16 h-16 bg-green-500 hover:bg-green-600 rounded-full shadow-2xl shadow-green-500/40 transition-colors"
            >
                <MessageCircle className="w-7 h-7 text-white" />
            </motion.a>

            {/* Pulse ring */}
            <span className="absolute inset-0 rounded-full bg-green-400 animate-ping opacity-20 pointer-events-none" />
        </div>
    );
};

export default WhatsAppButton;
