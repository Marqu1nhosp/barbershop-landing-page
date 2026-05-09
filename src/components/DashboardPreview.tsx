import { motion } from 'framer-motion';
import {
    BarChart3,
    Calendar,
    Settings,
    Users,
    TrendingUp,
} from 'lucide-react';

export default function DashboardPreview() {
    const menuItems = [
        { icon: BarChart3, label: 'Visão Geral', active: true },
        { icon: Calendar, label: 'Agendamentos' },
        { icon: Users, label: 'Profissionais' },
        { icon: TrendingUp, label: 'Financeiro' },
        { icon: Settings, label: 'Configurações' },
    ];

    const metrics = [
        {
            label: 'Agendamentos Hoje',
            value: '0',
            color: 'from-blue-500/20 to-blue-600/20',
            icon: '📅',
        },
        {
            label: 'Agendamentos no Mês',
            value: '2',
            color: 'from-purple-500/20 to-purple-600/20',
            icon: '📊',
        },
        {
            label: 'Faturamento Hoje',
            value: 'R$ 0.00',
            color: 'from-green-500/20 to-green-600/20',
            icon: '💰',
        },
    ];

    const bottomMetrics = [
        {
            label: 'Faturamento no Mês',
            value: 'R$ 120.00',
            color: 'from-orange-500/20 to-orange-600/20',
            icon: '💵',
        },
        {
            label: 'Clientes Atendidos',
            value: '1',
            color: 'from-pink-500/20 to-pink-600/20',
            icon: '👥',
        },
        {
            label: 'Taxa de Ocupação',
            value: '78%',
            color: 'from-cyan-500/20 to-cyan-600/20',
            icon: '📈',
        },
    ];

    return (
        <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-dark">
            {/* Background */}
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
                        Dashboard <span className="text-gradient">Administrativo</span>
                    </h2>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                        Visualize todas as informações da sua barbearia em tempo real com
                        uma interface intuitiva e poderosa.
                    </p>
                </motion.div>

                {/* Dashboard Mockup */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="relative group"
                >
                    {/* Glow Effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-gold/20 to-transparent rounded-3xl blur-3xl group-hover:blur-4xl transition-all" />

                    {/* Main Container */}
                    <div className="relative glass border border-gold/20 rounded-3xl overflow-hidden">
                        {/* Top Bar */}
                        <div className="bg-gradient-to-b from-dark-800 to-dark-900 border-b border-gold/10 px-8 py-5 flex justify-between items-center">
                            <div>
                                <h3 className="text-2xl font-bold text-white">
                                    Visão Geral
                                </h3>
                                <p className="text-xs text-gray-500 mt-1">
                                    Acompanhe métricas e desempenho da sua barbearia
                                </p>
                            </div>
                            <div className="flex gap-2">
                                <div className="w-9 h-9 bg-blue-500/20 rounded-lg flex items-center justify-center border border-blue-500/30 text-blue-400 font-semibold text-xs">
                                    ⚙️
                                </div>
                                <div className="w-9 h-9 bg-gold/20 rounded-lg flex items-center justify-center border border-gold/30 text-gold font-semibold text-xs">
                                    👤
                                </div>
                            </div>
                        </div>

                        {/* Content Grid */}
                        <div className="grid lg:grid-cols-6 p-8 gap-6">
                            {/* Sidebar */}
                            <motion.div
                                initial={{ x: -20, opacity: 0 }}
                                whileInView={{ x: 0, opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.1 }}
                                className="lg:col-span-1 space-y-1"
                            >
                                {menuItems.map((item, i) => {
                                    const Icon = item.icon;
                                    return (
                                        <motion.div
                                            key={i}
                                            whileHover={{ x: 4 }}
                                            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-all ${item.active
                                                ? 'bg-gradient-premium border border-gold/30 text-gold'
                                                : 'text-gray-500 hover:text-gray-300 hover:bg-dark-800/50'
                                                }`}
                                        >
                                            <Icon size={16} />
                                            <span className="text-xs font-medium">{item.label}</span>
                                        </motion.div>
                                    );
                                })}
                            </motion.div>

                            {/* Main Content */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                                className="lg:col-span-5 space-y-6"
                            >
                                {/* Top Metrics - 3 Columns */}
                                <div className="grid grid-cols-3 gap-4">
                                    {metrics.map((metric, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0, y: 10 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: i * 0.1 }}
                                            whileHover={{ y: -3 }}
                                            className={`glass border border-gold/10 rounded-xl p-5 space-y-3 bg-gradient-to-br ${metric.color}`}
                                        >
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <p className="text-xs text-gray-400 font-medium mb-2">
                                                        {metric.label}
                                                    </p>
                                                    <p className="text-2xl font-bold text-white">
                                                        {metric.value}
                                                    </p>
                                                </div>
                                                <span className="text-lg">{metric.icon}</span>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>

                                {/* Charts Row */}
                                <div className="grid lg:grid-cols-2 gap-4">
                                    {/* Bar Chart */}
                                    <motion.div
                                        whileHover={{ scale: 1.02 }}
                                        className="glass border border-gold/10 rounded-xl p-6"
                                    >
                                        <h4 className="text-sm font-semibold text-white mb-6">
                                            Agendamentos na Semana
                                        </h4>
                                        <div className="flex items-end justify-between h-32 gap-1.5">
                                            {['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sab', 'Dom'].map(
                                                (day, i) => (
                                                    <motion.div
                                                        key={i}
                                                        animate={{
                                                            height: [
                                                                '20px',
                                                                `${30 + (i % 4) * 25}px`,
                                                                '20px',
                                                            ],
                                                        }}
                                                        transition={{
                                                            duration: 2.5,
                                                            delay: i * 0.1,
                                                            repeat: Infinity,
                                                        }}
                                                        className="flex-1 bg-gradient-to-t from-blue-500 rounded-t-md hover:from-blue-600 to-blue-500 transition-colors group"
                                                        title={day}
                                                    />
                                                )
                                            )}
                                        </div>
                                        <p className="text-xs text-gray-500 mt-4 text-center">
                                            Dias da Semana
                                        </p>
                                    </motion.div>

                                    {/* Pie Chart */}
                                    <motion.div
                                        whileHover={{ scale: 1.02 }}
                                        className="glass border border-gold/10 rounded-xl p-6 flex flex-col items-center justify-center"
                                    >
                                        <h4 className="text-sm font-semibold text-white mb-6 w-full">
                                            Serviços Mais Realizados
                                        </h4>
                                        <motion.div
                                            animate={{ rotate: 360 }}
                                            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                                            className="relative w-24 h-24 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"
                                        >
                                            <div className="absolute inset-2 bg-dark-900 rounded-full" />
                                            <div className="absolute inset-0 flex items-center justify-center text-2xl">
                                                📊
                                            </div>
                                        </motion.div>
                                        <p className="text-xs text-gray-500 mt-4">
                                            Análise em tempo real
                                        </p>
                                    </motion.div>
                                </div>

                                {/* Bottom Metrics */}
                                <div className="grid grid-cols-3 gap-4">
                                    {bottomMetrics.map((metric, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0, y: 10 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: (i + 3) * 0.1 }}
                                            whileHover={{ y: -3 }}
                                            className={`glass border border-gold/10 rounded-xl p-5 space-y-3 bg-gradient-to-br ${metric.color}`}
                                        >
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <p className="text-xs text-gray-400 font-medium mb-2">
                                                        {metric.label}
                                                    </p>
                                                    <p className="text-2xl font-bold text-white">
                                                        {metric.value}
                                                    </p>
                                                </div>
                                                <span className="text-lg">{metric.icon}</span>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
