import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const faqs = [
        {
            question: 'Quanto custa começar com o Barbershop?',
            answer:
                'O plano Profissional custa R$150/mês com tudo incluído. Você ganha 30 dias grátis para testar a plataforma completamente. Nenhum cartão de crédito é necessário para o trial.',
        },
        {
            question: 'O sistema oferece agendamento online para clientes?',
            answer:
                'Sim! Seus clientes podem agendar online 24/7.',
        },
        {
            question: 'É possível gerenciar múltiplas unidades?',
            answer:
                'Sim, o Barbershop permite gerenciar quantas unidades quiser. Cada unidade tem seu próprio dashboard, mas você consegue visualizar um consolidado geral do negócio.',
        },
        {
            question: 'Quais são os métodos de pagamento aceitos?',
            answer:
                'Aceitamos todos os principais cartões de crédito e débito, PIX, transferência bancária e boleto. Você configura o método preferido uma única vez.',
        },
        {
            question: 'Qual é o período mínimo de contrato?',
            answer:
                'Não há contrato mínimo. Você pode cancelar quando quiser, sem multas ou taxas adicionais. Mas temos certeza que você vai querer continuar!',
        },
    ];

    return (
        <section
            id="faq"
            className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-dark"
        >
            {/* Background */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-20 left-10 w-72 h-72 bg-gold/5 rounded-full blur-3xl" />
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
            </div>

            <div className="max-w-3xl mx-auto relative z-10">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        Perguntas <span className="text-gradient">Frequentes</span>
                    </h2>
                    <p className="text-xl text-gray-400">
                        Tiramos aqui as dúvidas mais comuns dos nossos clientes.
                    </p>
                </motion.div>

                {/* FAQ Items */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="space-y-4"
                >
                    {faqs.map((faq, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                        >
                            <button
                                onClick={() =>
                                    setOpenIndex(openIndex === index ? null : index)
                                }
                                className="w-full text-left"
                            >
                                <motion.div
                                    whileHover={{ backgroundColor: 'rgba(212, 175, 55, 0.05)' }}
                                    className="w-full glass border border-gold/10 hover:border-gold/30 rounded-xl p-6 transition-colors"
                                >
                                    <div className="flex items-center justify-between">
                                        <h3 className="text-lg font-semibold text-white pr-4">
                                            {faq.question}
                                        </h3>
                                        <motion.div
                                            animate={{ rotate: openIndex === index ? 180 : 0 }}
                                            transition={{ duration: 0.3 }}
                                            className="flex-shrink-0"
                                        >
                                            <ChevronDown
                                                size={24}
                                                className="text-gold"
                                            />
                                        </motion.div>
                                    </div>
                                </motion.div>
                            </button>

                            {/* Answer */}
                            <AnimatePresence>
                                {openIndex === index && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        exit={{ opacity: 0, height: 0 }}
                                        transition={{ duration: 0.3 }}
                                        className="overflow-hidden"
                                    >
                                        <motion.div
                                            initial={{ y: -10 }}
                                            animate={{ y: 0 }}
                                            exit={{ y: -10 }}
                                            className="glass border border-gold/10 border-t-0 rounded-b-xl px-6 py-6 text-gray-400 leading-relaxed"
                                        >
                                            {faq.answer}
                                        </motion.div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Contact Support */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="mt-16 text-center"
                >
                    <p className="text-gray-400 mb-4">
                        Ainda não encontrou sua resposta?
                    </p>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-8 py-3 bg-gradient-to-r from-gold to-yellow-400 text-dark-900 font-semibold rounded-lg hover:shadow-lg transition-shadow"
                    >
                        Fale com nosso Suporte
                    </motion.button>
                </motion.div>
            </div>
        </section>
    );
}
