import { motion } from 'framer-motion';
import { Check, ArrowRight } from 'lucide-react';

export default function PricingSection() {
    const features = [
        'Dashboard administrativo completo',
        'Controle financeiro',
        'Cadastro de profissionais',
        'Gestão de clientes',
        'Relatórios inteligentes',
        'Configurações da barbearia',
        'Agendamento online',
        'Suporte 24 horas',
    ];

    return (
        <section
            id="planos"
            className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-dark"
        >
            {/* Background */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-20 left-10 w-72 h-72 bg-gold/5 rounded-full blur-3xl" />
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
            </div>

            <div className="max-w-4xl mx-auto relative z-10">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        Planos <span className="text-gradient">Transparentes</span>
                    </h2>
                    <p className="text-xl text-gray-400">
                        Um único plano premium com tudo o que sua barbearia precisa.
                    </p>
                </motion.div>

                {/* Pricing Card */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="relative group"
                >
                    {/* Glow Background */}
                    <div className="absolute -inset-1 bg-gradient-to-r from-gold/30 via-gold/10 to-gold/30 rounded-2xl blur-2xl group-hover:blur-3xl transition-all opacity-75 group-hover:opacity-100" />

                    {/* Premium Badge */}
                    <motion.div
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 3, repeat: Infinity }}
                        className="absolute -top-8 left-1/2 transform -translate-x-1/2 z-20"
                    >
                        <div className="px-4 py-2 bg-gradient-to-r from-gold to-yellow-400 text-dark-900 font-bold rounded-full text-sm">
                            ✨ Plano Profissional
                        </div>
                    </motion.div>

                    {/* Card */}
                    <div className="relative glass border-2 border-gold/40 rounded-2xl p-12 space-y-8">
                        {/* Price */}
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            className="text-center space-y-2"
                        >
                            <div className="flex items-baseline justify-center gap-2">
                                <span className="text-7xl font-bold text-gold">R$ 150</span>
                                <span className="text-2xl text-gray-400">/mês</span>
                            </div>
                            <p className="text-gray-400">
                                Faturamento mensal ilimitado
                            </p>
                        </motion.div>

                        {/* CTA Button */}
                        <motion.button
                            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(212, 175, 55, 0.4)' }}
                            whileTap={{ scale: 0.95 }}
                            className="w-full py-4 bg-gradient-to-r from-gold to-yellow-400 text-dark-900 font-bold rounded-lg flex items-center justify-center gap-2 group hover:shadow-lg transition-shadow text-lg"
                        >
                            Assinar agora
                            <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                        </motion.button>

                        {/* Divider */}
                        <div className="h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

                        {/* Features */}
                        <div className="space-y-4">
                            <h3 className="text-lg font-bold text-white mb-6">
                                Tudo incluído:
                            </h3>

                            <div className="grid md:grid-cols-2 gap-4">
                                {features.map((feature, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.05 }}
                                        whileHover={{ x: 5 }}
                                        className="flex items-center gap-3 group cursor-pointer"
                                    >
                                        <motion.div
                                            whileHover={{ scale: 1.2, rotate: 180 }}
                                            className="w-5 h-5 rounded-full bg-gradient-to-br from-gold to-yellow-400 flex items-center justify-center flex-shrink-0"
                                        >
                                            <Check size={16} className="text-dark-900" />
                                        </motion.div>
                                        <span className="text-gray-300 group-hover:text-white transition-colors">
                                            {feature}
                                        </span>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        {/* Divider */}
                        <div className="h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

                        {/* Additional Info */}
                        <motion.div
                            whileHover={{ scale: 1.02 }}
                            className="bg-gradient-premium border border-gold/20 rounded-xl p-4 text-center space-y-2"
                        >
                            <p className="text-sm text-gray-400">
                                💡 Comece com 30 dias grátis
                            </p>
                            <p className="text-sm text-gold font-semibold">
                                Nenhum cartão de crédito necessário
                            </p>
                        </motion.div>
                    </div>
                </motion.div>

                {/* Bottom CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="mt-16 text-center"
                >
                    <p className="text-gray-400 mb-6">
                        Ainda tem dúvidas? Converse com nossa equipe
                    </p>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-8 py-3 border-2 border-gold/30 hover:border-gold text-white font-semibold rounded-lg transition-colors"
                    >
                        Agendar Demonstração
                    </motion.button>
                </motion.div>
            </div>
        </section>
    );
}
