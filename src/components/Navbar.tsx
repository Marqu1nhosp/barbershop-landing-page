import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const navItems = [
        { label: 'Recursos', href: '#recursos' },
        { label: 'Benefícios', href: '#beneficios' },
        { label: 'Planos', href: '#planos' },
        { label: 'FAQ', href: '#faq' },
        { label: 'Contato', href: '#contato' },
    ];

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6 }}
            className="fixed top-0 w-full z-50 glass border-b border-gold/10"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    {/* Logo */}
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        className="flex items-center gap-2"
                    >
                        <img
                            src="/logo-dark.svg"
                            alt="Barbershop"
                            className="w-36 h-36"
                        />
                        <span className="text-2xl font-bold text-gradient hidden sm:inline">
                        </span>
                    </motion.div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-8">
                        {navItems.map((item) => (
                            <motion.a
                                key={item.label}
                                href={item.href}
                                whileHover={{ color: '#d4af37' }}
                                className="text-sm text-gray-300 hover:text-gold transition-colors"
                            >
                                {item.label}
                            </motion.a>
                        ))}
                    </div>

                    {/* CTA Button */}
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="hidden md:block px-6 py-2 bg-gradient-to-r from-gold to-yellow-400 text-dark-900 font-semibold rounded-lg hover:shadow-lg transition-shadow"
                    >
                        Entrar
                    </motion.button>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="md:hidden text-gold"
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                {/* Mobile Navigation */}
                <motion.div
                    animate={{ height: isOpen ? 'auto' : 0 }}
                    className="md:hidden overflow-hidden"
                >
                    <div className="pb-4 space-y-4 border-t border-gold/10 pt-4">
                        {navItems.map((item) => (
                            <a
                                key={item.label}
                                href={item.href}
                                className="block text-sm text-gray-300 hover:text-gold transition-colors"
                            >
                                {item.label}
                            </a>
                        ))}
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="w-full px-6 py-2 bg-gradient-to-r from-gold to-yellow-400 text-dark-900 font-semibold rounded-lg"
                        >
                            Entrar
                        </motion.button>
                    </div>
                </motion.div>
            </div>
        </motion.nav>
    );
}
