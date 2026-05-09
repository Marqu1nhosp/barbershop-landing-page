import { motion } from 'framer-motion';
import {
    Calendar,
    BarChart3,
    Users,
    CreditCard,
    FileText,
    Settings,
    Headphones,
} from 'lucide-react';

export default function BenefitsSection() {
    const benefits = [
        {
            icon: Calendar,
            title: 'Agendamento Online',
            description:
                'Seus clientes marcam horários 24/7 de forma fácil e segura.',
        },
        {
            icon: BarChart3,
            title: 'Dashboard Administrativo',
            description:
                'Visualize todas as informações importantes da sua barbearia em tempo real.',
        },
        {
            icon: CreditCard,
            title: 'Controle Financeiro',
            description:
                'Gerencie receitas e despesas.',
        },
        {
            icon: Users,
            title: 'Cadastro de Profissionais',
            description:
                'Adicione profissionais, defina horários e acompanhe desempenho.',
        },
        {
            icon: FileText,
            title: 'Gestão de Clientes',
            description:
                'Mantenha histórico completo de cada cliente.',
        },
        {
            icon: Settings,
            title: 'Configurações da Barbearia',
            description:
                'Configure horários de funcionamento, telefone, descrição da barbearia.',
        },
        {
            icon: Headphones,
            title: 'Suporte 24 Horas',
            description:
                'Time dedicado pronto para ajudar quando você precisar.',
        },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2,
            },
        },
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5 },
        },
    };

    return (
        <section
            id="beneficios"
            className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-dark"
        >
            {/* Background Elements */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-20 left-10 w-72 h-72 bg-gold/5 rounded-full blur-3xl" />
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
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
                        <span className="text-gradient">Benefícios Exclusivos</span>
                    </h2>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                        Acesso completo a todas as ferramentas que sua barbearia precisa
                        para crescer e prosperar.
                    </p>
                </motion.div>

                {/* Benefits Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                    {benefits.map((benefit, index) => {
                        const Icon = benefit.icon;
                        return (
                            <motion.div
                                key={index}
                                variants={cardVariants}
                                whileHover={{ y: -10 }}
                                className="group relative glass border border-gold/10 hover:border-gold/30 rounded-xl p-6 overflow-hidden"
                            >
                                {/* Glow on hover */}
                                <div className="absolute inset-0 bg-gradient-to-br from-gold/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                                {/* Content */}
                                <div className="relative z-10 space-y-4">
                                    {/* Icon */}
                                    <motion.div
                                        whileHover={{ scale: 1.1, rotate: 5 }}
                                        className="w-12 h-12 bg-gradient-to-br from-gold/30 to-gold/10 rounded-lg flex items-center justify-center"
                                    >
                                        <Icon className="text-gold" size={24} />
                                    </motion.div>

                                    {/* Title */}
                                    <h3 className="text-lg font-bold text-white">
                                        {benefit.title}
                                    </h3>

                                    {/* Description */}
                                    <p className="text-sm text-gray-400 leading-relaxed">
                                        {benefit.description}
                                    </p>
                                </div>

                                {/* Border animation */}
                                <div className="absolute inset-0 bg-gradient-to-r from-gold/0 via-gold/20 to-gold/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl" />
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}
