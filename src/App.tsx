import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import BenefitsSection from './components/BenefitsSection';
import HowItWorks from './components/HowItWorks';
import DashboardPreview from './components/DashboardPreview';
import PricingSection from './components/PricingSection';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

export default function App() {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Simular carregamento inicial
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 500);

        return () => clearTimeout(timer);
    }, []);

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-gradient-dark">
                <div className="text-center space-y-4">
                    <div className="inline-block animate-bounce">
                        <img
                            src="/logo-dark.svg"
                            alt="Barbershop"
                            className="w-16 h-16"
                        />
                    </div>
                    <p className="text-gold font-semibold">Carregando...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-dark overflow-x-hidden">
            {/* Background effects */}
            <div className="fixed inset-0 bg-gradient-dark pointer-events-none" />

            {/* Navigation */}
            <Navbar />

            {/* Main Content */}
            <main>
                <HeroSection />
                <BenefitsSection />
                <HowItWorks />
                <DashboardPreview />
                <PricingSection />
                <Testimonials />
                <FAQ />
            </main>

            {/* Footer */}
            <Footer />
        </div>
    );
}
