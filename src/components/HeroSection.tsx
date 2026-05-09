import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';

export default function HeroSection() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.3,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: 'easeOut' },
        },
    };

    return (
        <section className="relative min-h-screen flex items-center justify-center pt-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
            {/* Background Elements */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
            </div>

            <div className="max-w-7xl mx-auto relative z-10">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="text-center space-y-8"
                >
                    {/* Headline */}
                    <motion.div variants={itemVariants} className="space-y-4">
                        <motion.div
                            className="inline-block px-4 py-2 bg-gradient-premium rounded-full border border-gold/30"
                            whileHover={{ scale: 1.05 }}
                        >
                            <span className="text-sm font-semibold text-gold">
                                ✨ Solução Premium para sua Barbearia
                            </span>
                        </motion.div>

                        <h1 className="text-5xl md:text-7xl font-bold leading-tight">
                            <span className="text-white">Gerencie sua </span>
                            <span className="text-gradient">barbearia</span>
                            <span className="text-white"> de forma inteligente</span>
                        </h1>
                    </motion.div>

                    {/* Subheadline */}
                    <motion.p
                        variants={itemVariants}
                        className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed"
                    >
                        Controle agendamentos, profissionais, clientes e finanças em uma
                        única plataforma moderna. Aumente sua produtividade e receita.
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        variants={itemVariants}
                        className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                    >
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-4 bg-gradient-to-r from-gold to-yellow-400 text-dark-900 font-bold rounded-lg flex items-center gap-2 group hover:shadow-lg transition-shadow"
                        >
                            Começar agora
                            <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                        </motion.button>

                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-4 bg-transparent border-2 border-gold/30 hover:border-gold text-white font-bold rounded-lg flex items-center gap-2 transition-colors"
                        >
                            <Play size={18} />
                            Ver demonstração
                        </motion.button>
                    </motion.div>

                    {/* Dashboard Mockup */}
                    <motion.div
                        variants={itemVariants}
                        className="mt-16 relative"
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1, duration: 0.8 }}
                            className="relative group"
                        >
                            {/* Glow Effect */}
                            <div className="absolute inset-0 bg-gradient-to-r from-gold/20 to-transparent rounded-2xl blur-2xl group-hover:blur-3xl transition-all" />

                            {/* Mockup Container */}
                            <div className="relative glass backdrop-blur-xl border border-gold/20 rounded-2xl overflow-hidden p-4 sm:p-8">
                                {/* Window Header */}
                                <div className="flex items-center gap-2 mb-6 pb-4 border-b border-gold/10">
                                    <div className="flex gap-2">
                                        <div className="w-3 h-3 rounded-full bg-red-500" />
                                        <div className="w-3 h-3 rounded-full bg-yellow-500" />
                                        <div className="w-3 h-3 rounded-full bg-green-500" />
                                    </div>
                                </div>

                                {/* Dashboard Content */}
                                <div className="space-y-6">
                                    {/* Header */}
                                    <div className="flex justify-between items-center">
                                        <div className="space-y-2">
                                            <div className="h-4 bg-gold/20 rounded w-32" />
                                            <div className="h-3 bg-gray-600/30 rounded w-48" />
                                        </div>
                                        <div className="flex gap-2">
                                            <div className="w-10 h-10 bg-gold/20 rounded-lg" />
                                            <div className="w-10 h-10 bg-gold/20 rounded-lg" />
                                        </div>
                                    </div>

                                    {/* Sidebar + Content */}
                                    <div className="grid grid-cols-4 gap-4">
                                        {/* Sidebar */}
                                        <div className="col-span-1 space-y-2">
                                            <div className="h-3 bg-gold/30 rounded w-full" />
                                            <div className="h-3 bg-gray-600/30 rounded w-full" />
                                            <div className="h-3 bg-gray-600/30 rounded w-full" />
                                            <div className="h-3 bg-gray-600/30 rounded w-full" />
                                        </div>

                                        {/* Main Content */}
                                        <div className="col-span-3 space-y-4">
                                            <div className="grid grid-cols-3 gap-4">
                                                {[...Array(3)].map((_, i) => (
                                                    <div
                                                        key={i}
                                                        className="h-20 bg-gradient-premium rounded-lg border border-gold/20"
                                                    />
                                                ))}
                                            </div>

                                            {/* Chart Area */}
                                            <div className="h-40 bg-gradient-premium rounded-lg border border-gold/20 flex items-end justify-around p-4">
                                                {[...Array(5)].map((_, i) => (
                                                    <motion.div
                                                        key={i}
                                                        animate={{ height: ['20px', `${30 + i * 20}px`, '20px'] }}
                                                        transition={{
                                                            duration: 2,
                                                            delay: i * 0.1,
                                                            repeat: Infinity,
                                                        }}
                                                        className="w-8 bg-gradient-to-t from-gold to-yellow-300 rounded-t-lg"
                                                    />
                                                ))}
                                            </div>

                                            {/* Table Preview */}
                                            <div className="space-y-2">
                                                {[...Array(3)].map((_, i) => (
                                                    <div
                                                        key={i}
                                                        className="h-3 bg-gray-600/20 rounded w-full"
                                                    />
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
            >
                <div className="text-gold text-2xl">↓</div>
            </motion.div>
        </section>
    );
}
