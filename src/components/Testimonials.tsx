import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

export default function Testimonials() {
    const testimonials = [
        {
            name: 'Carlos Silva',
            role: 'Dono da Barbearia Silva',
            content:
                'O Barbershop transformou minha forma de gerenciar a barbearia. Agora tenho tempo para focar no crescimento do negócio.',
            rating: 5,
            image: '👨‍💼',
        },
        {
            name: 'André Mendes',
            role: 'Gerente da Barbearia Premium',
            content:
                'Aumentamos nossa receita em 40% depois de implementar o sistema. A organização é perfeita!',
            rating: 5,
            image: '👨‍💼',
        },
        {
            name: 'João Costa',
            role: 'Proprietário - Barber Studio',
            content:
                'Melhor investimento que fiz para minha barbearia. O suporte é excelente e o sistema é muito intuitivo.',
            rating: 5,
            image: '👨‍💼',
        },
        {
            name: 'Felipe Nunes',
            role: 'Dono da Barbearia Central',
            content:
                'Meus clientes adoram poder agendar online. Reduzi muito as ligações e o sistema é super confiável.',
            rating: 5,
            image: '👨‍💼',
        },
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

    const cardVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5 },
        },
    };

    return (
        <section className="relative py-20 px-4 sm:px-6 lg:px-8">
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
                        Confiado por Donos de <span className="text-gradient">Barbearias</span>
                    </h2>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                        Veja o que nossos clientes dizem sobre o Barbershop.
                    </p>
                </motion.div>

                {/* Testimonials Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={index}
                            variants={cardVariants}
                            whileHover={{ y: -10 }}
                            className="group relative glass border border-gold/10 hover:border-gold/30 rounded-xl p-6 space-y-4 overflow-hidden"
                        >
                            {/* Glow on hover */}
                            <div className="absolute inset-0 bg-gradient-to-br from-gold/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                            {/* Content */}
                            <div className="relative z-10 space-y-4">
                                {/* Rating */}
                                <div className="flex gap-1">
                                    {[...Array(testimonial.rating)].map((_, i) => (
                                        <motion.div
                                            key={i}
                                            whileHover={{ scale: 1.2, rotate: 15 }}
                                            initial={{ scale: 0 }}
                                            whileInView={{ scale: 1 }}
                                            transition={{ delay: i * 0.1 }}
                                        >
                                            <Star
                                                size={16}
                                                className="fill-gold text-gold"
                                            />
                                        </motion.div>
                                    ))}
                                </div>

                                {/* Quote */}
                                <blockquote className="text-gray-300 leading-relaxed">
                                    "{testimonial.content}"
                                </blockquote>

                                {/* Author */}
                                <div className="flex items-center gap-3 pt-4 border-t border-gold/10">
                                    <motion.div
                                        whileHover={{ scale: 1.2 }}
                                        className="text-3xl"
                                    >
                                        {testimonial.image}
                                    </motion.div>
                                    <div>
                                        <p className="font-semibold text-white text-sm">
                                            {testimonial.name}
                                        </p>
                                        <p className="text-xs text-gray-400">
                                            {testimonial.role}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
