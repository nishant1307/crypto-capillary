import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-emerald-900/95 backdrop-blur-md shadow-lg py-4' : 'bg-transparent py-6'}`}>
            <div className="container mx-auto px-6 flex justify-between items-center">
                {/* Logo */}
                <div className="flex items-center gap-2">
                    <img src="/logo.png" alt="Crypto Capillary Logo" className="w-8 h-8 rounded-full" />
                    <span className={`text-xl font-serif font-bold tracking-wide ${isScrolled ? 'text-white' : 'text-white'}`}>
                        Crypto<span className="text-gold-500">Capillary</span>
                    </span>
                </div>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-8">
                    <a href="#how-it-works" className="text-white/80 hover:text-gold-500 transition-colors text-sm font-medium">How It Works</a>
                    <a href="#compliance" className="text-white/80 hover:text-gold-500 transition-colors text-sm font-medium">Compliance</a>
                    <a href="#pricing" className="text-white/80 hover:text-gold-500 transition-colors text-sm font-medium">Pricing</a>
                </div>

                {/* CTA Buttons */}
                <div className="hidden md:flex items-center gap-4">
                    <button className="text-white hover:text-gold-500 font-medium text-sm">Login</button>
                    <button className="bg-gold-500 hover:bg-gold-600 text-emerald-900 font-bold py-2 px-6 rounded-full transition-all transform hover:scale-105 shadow-[0_0_15px_rgba(212,175,55,0.4)]">
                        Start Investing
                    </button>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden text-white"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="md:hidden absolute top-full left-0 w-full bg-emerald-900 border-t border-white/10 p-6 flex flex-col gap-4 shadow-xl">
                    <a href="#how-it-works" className="text-white/80 hover:text-gold-500" onClick={() => setIsMobileMenuOpen(false)}>How It Works</a>
                    <a href="#compliance" className="text-white/80 hover:text-gold-500" onClick={() => setIsMobileMenuOpen(false)}>Compliance</a>
                    <a href="#pricing" className="text-white/80 hover:text-gold-500" onClick={() => setIsMobileMenuOpen(false)}>Pricing</a>
                    <hr className="border-white/10" />
                    <button className="text-white text-left">Login</button>
                    <button className="bg-gold-500 text-emerald-900 font-bold py-3 rounded-lg text-center">Start Investing</button>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
