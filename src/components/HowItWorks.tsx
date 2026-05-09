import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';

export default function HowItWorks() {
    const steps = [
        {
            number: '01',
            title: 'Entre em Contato Conosco',
            description:
                'Converse com nossa equipe sobre como o Barbershop pode transformar seu negócio. Oferecemos consultoria gratuita e demonstração completa da plataforma.',
            features: ['Consultoria gratuita', 'Demo personalizada', 'Suporte especializado'],
        },
        {
            number: '02',
            title: 'Cadastre sua Barbearia',
            description:
                'Crie uma conta, preencha os dados da sua barbearia e defina suas preferências iniciais. Leva apenas 5 minutos!',
            features: ['Dados da empresa', 'Preferências iniciais', 'Integração rápida'],
        },
        {
            number: '03',
            title: 'Configure Profissionais e Horários',
            description:
                'Adicione seus profissionais, defina horários de trabalho, especialidades e comissões. Seu sistema estará pronto para operar!',
            features: ['Cadastro de profissionais', 'Horários personalizados', 'Gestão de comissões'],
        },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.1,
            },
        },
    };

    const stepVariants = {
        hidden: { opacity: 0, x: -50 },
        visible: {
            opacity: 1,
            x: 0,
            transition: { duration: 0.6 },
        },
    };

    return (
        <section id="recursos" className="relative py-20 px-4 sm:px-6 lg:px-8">
            {/* Background */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
            </div>

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        Como <span className="text-gradient">Funciona</span>
                    </h2>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                        Em apenas 3 passos simples, sua barbearia estará pronta para crescer.
                    </p>
                </motion.div>

                {/* Steps */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="space-y-12"
                >
                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            variants={stepVariants}
                            className="grid md:grid-cols-2 gap-8 items-center"
                        >
                            {/* Content */}
                            <div className={index % 2 === 1 ? 'md:order-2' : ''}>
                                <div className="space-y-4">
                                    {/* Number */}
                                    <motion.div
                                        whileHover={{ scale: 1.1 }}
                                        className="inline-block"
                                    >
                                        <span className="text-6xl font-bold text-gold/20">
                                            {step.number}
                                        </span>
                                    </motion.div>

                                    {/* Title */}
                                    <h3 className="text-3xl font-bold text-white">
                                        {step.title}
                                    </h3>

                                    {/* Description */}
                                    <p className="text-lg text-gray-400 leading-relaxed">
                                        {step.description}
                                    </p>

                                    {/* Features */}
                                    <div className="space-y-3 pt-4">
                                        {step.features.map((feature, i) => (
                                            <motion.div
                                                key={i}
                                                initial={{ opacity: 0, x: -20 }}
                                                whileInView={{ opacity: 1, x: 0 }}
                                                transition={{ delay: i * 0.1 }}
                                                className="flex items-center gap-3"
                                            >
                                                <div className="w-6 h-6 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0">
                                                    <Check size={16} className="text-gold" />
                                                </div>
                                                <span className="text-gray-300">{feature}</span>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Visual */}
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                className={index % 2 === 1 ? 'md:order-1' : ''}
                            >
                                <div className="relative group">
                                    {/* Glow */}
                                    <div className="absolute inset-0 bg-gradient-to-r from-gold/10 to-transparent rounded-2xl blur-2xl group-hover:blur-3xl transition-all" />

                                    {/* Card */}
                                    <div className="relative glass border border-gold/20 rounded-2xl p-8 space-y-6">
                                        {/* Placeholder circles */}
                                        <div className="flex gap-4">
                                            <div className="w-12 h-12 bg-gold/20 rounded-lg" />
                                            <div className="flex-1 space-y-2">
                                                <div className="h-3 bg-gold/20 rounded w-3/4" />
                                                <div className="h-2 bg-gray-600/30 rounded w-1/2" />
                                            </div>
                                        </div>

                                        {/* Chart bars */}
                                        <div className="flex items-end justify-between h-32 gap-2">
                                            {[...Array(4)].map((_, i) => (
                                                <motion.div
                                                    key={i}
                                                    animate={{
                                                        height: [
                                                            '20px',
                                                            `${30 + (i + 1) * 15}px`,
                                                            '20px',
                                                        ],
                                                    }}
                                                    transition={{
                                                        duration: 2,
                                                        delay: i * 0.15,
                                                        repeat: Infinity,
                                                    }}
                                                    className="flex-1 bg-gradient-to-t from-gold to-yellow-300 rounded-t-lg"
                                                />
                                            ))}
                                        </div>

                                        {/* Items */}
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
                            </motion.div>

                            {/* Arrow connector */}
                            {index < steps.length - 1 && (
                                <motion.div
                                    animate={{ y: [0, 10, 0] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                    className="hidden md:flex justify-center col-span-2"
                                >
                                    <ArrowRight
                                        size={40}
                                        className="text-gold/30 rotate-90"
                                    />
                                </motion.div>
                            )}
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
