import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, ArrowRight } from 'lucide-react';

export default function Footer() {
    const footerLinks = {
        Produto: ['Recursos', 'Preços', 'Segurança', 'Roadmap'],
        Empresa: ['Sobre', 'Blog', 'Carreiras', 'Contato'],
        Legal: ['Privacidade', 'Termos', 'Cookies', 'Conformidade'],
        Suporte: ['Documentação', 'API', 'Status', 'Help Center'],
    };

    const socialLinks = [
        { icon: Github, label: 'GitHub', href: '#' },
        { icon: Linkedin, label: 'LinkedIn', href: '#' },
        { icon: Mail, label: 'Email', href: '#' },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5 },
        },
    };

    return (
        <footer className="relative bg-gradient-dark border-t border-gold/10">
            {/* Background */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute bottom-0 left-10 w-72 h-72 bg-gold/5 rounded-full blur-3xl" />
            </div>

            <div className="relative z-10">
                {/* CTA Section */}
                <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-b border-gold/10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-center space-y-6"
                    >
                        <h2 className="text-4xl md:text-5xl font-bold">
                            Pronto para <span className="text-gradient">crescer</span>?
                        </h2>
                        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                            Junte-se a centenas de donos de barbearias que já transformaram
                            seus negócios com o Barbershop.
                        </p>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-gold to-yellow-400 text-dark-900 font-bold rounded-lg hover:shadow-lg transition-shadow text-lg group"
                        >
                            Começar agora
                            <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                        </motion.button>
                    </motion.div>
                </section>

                {/* Footer Content */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="grid md:grid-cols-5 gap-8 mb-12"
                    >
                        {/* Logo and Description */}
                        <motion.div
                            variants={itemVariants}
                            className="md:col-span-1 space-y-4"
                        >
                            <div className="flex items-center gap-2">
                                <img
                                    src="/logo-dark.svg"
                                    alt="Barbershop"
                                    className="w-36 h-36"
                                />

                            </div>
                            <p className="text-sm text-gray-400 leading-relaxed">
                                Plataforma premium para gerenciamento de barbearias. Transforme
                                seu negócio com tecnologia.
                            </p>
                        </motion.div>

                        {/* Footer Links */}
                        {Object.entries(footerLinks).map(([category, links], idx) => (
                            <motion.div
                                key={category}
                                variants={itemVariants}
                                className="space-y-4"
                            >
                                <h3 className="font-semibold text-white">{category}</h3>
                                <ul className="space-y-2">
                                    {links.map((link) => (
                                        <li key={link}>
                                            <motion.a
                                                href="#"
                                                whileHover={{ x: 5, color: '#d4af37' }}
                                                className="text-sm text-gray-400 hover:text-gold transition-colors"
                                            >
                                                {link}
                                            </motion.a>
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}

                        {/* Newsletter */}
                        <motion.div
                            variants={itemVariants}
                            className="space-y-4"
                        >
                            <h3 className="font-semibold text-white">Newsletter</h3>
                            <p className="text-sm text-gray-400">
                                Receba dicas e atualizações diretamente na sua caixa de entrada.
                            </p>
                            <form className="flex gap-2">
                                <input
                                    type="email"
                                    placeholder="seu@email.com"
                                    className="flex-1 px-4 py-2 bg-dark-800 border border-gold/20 rounded-lg text-sm text-white placeholder-gray-600 focus:outline-none focus:border-gold/50 transition-colors"
                                />
                                <button
                                    type="submit"
                                    className="px-4 py-2 bg-gold/20 hover:bg-gold/30 border border-gold/30 text-gold rounded-lg transition-colors"
                                >
                                    <ArrowRight size={20} />
                                </button>
                            </form>
                        </motion.div>
                    </motion.div>

                    {/* Divider */}
                    <div className="h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent mb-8" />

                    {/* Bottom Bar */}
                    <motion.div
                        variants={itemVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="flex flex-col md:flex-row md:items-center md:justify-between gap-6"
                    >
                        {/* Copyright */}
                        <p className="text-sm text-gray-400">
                            © {new Date().getFullYear()} Barbershop. Todos os direitos reservados.
                        </p>

                        {/* Social Links */}
                        <motion.div
                            className="flex items-center gap-4"
                            variants={containerVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                        >
                            {socialLinks.map((social) => {
                                const Icon = social.icon;
                                return (
                                    <motion.a
                                        key={social.label}
                                        href={social.href}
                                        variants={itemVariants}
                                        whileHover={{ scale: 1.2, color: '#d4af37' }}
                                        whileTap={{ scale: 0.9 }}
                                        className="w-10 h-10 rounded-lg glass border border-gold/20 hover:border-gold/50 flex items-center justify-center text-gray-400 hover:text-gold transition-colors group"
                                        aria-label={social.label}
                                    >
                                        <Icon size={20} />
                                    </motion.a>
                                );
                            })}
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </footer>
    );
}
