import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, TrendingUp, Globe, ArrowRight, Building2, Lock } from 'lucide-react';
import heroImage from '../assets/hero-image-v2.png';

const FeatureCard = ({ icon: Icon, title, description }) => (
    <div className="bg-emerald-900/40 p-8 rounded-2xl shadow-lg border border-emerald-500/10 backdrop-blur-sm hover:bg-emerald-800/40 hover:border-emerald-500/30 transition-all duration-300 group">
        <div className="w-14 h-14 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white transition-colors mb-6 border border-emerald-500/20">
            <Icon size={28} />
        </div>
        <h3 className="text-xl font-bold text-white font-serif mb-3">{title}</h3>
        <p className="text-emerald-100/70 leading-relaxed">{description}</p>
    </div>
);

export default function Landing() {
    return (
        <div className="min-h-screen bg-emerald-950 font-sans text-white selection:bg-gold-500 selection:text-emerald-950">
            {/* Navbar */}
            <nav className="fixed w-full z-50 bg-emerald-950/80 backdrop-blur-md border-b border-emerald-500/10">
                <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <img src="/logo.png" alt="Crypto Capillary Logo" className="w-10 h-10 rounded-full border border-emerald-500/20" />
                        <span className="text-xl font-bold text-white font-serif tracking-wide">CryptoCapillary</span>
                    </div>
                    <div className="flex items-center gap-6">
                        <Link to="/login" className="text-emerald-100/80 font-medium hover:text-white transition-colors">
                            Institutional Login
                        </Link>
                        <Link to="/login" className="bg-gradient-to-r from-emerald-400 to-emerald-600 text-emerald-950 px-6 py-2.5 rounded-full font-bold hover:shadow-lg hover:shadow-emerald-500/20 transition-all">
                            Get Started
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
                {/* Background Glows */}
                <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-emerald-500/10 blur-[120px] rounded-full pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 w-[30%] h-[30%] bg-gold-500/5 blur-[100px] rounded-full pointer-events-none"></div>

                <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
                    <div className="space-y-8">
                        <div className="inline-flex items-center gap-2 bg-emerald-900/50 px-4 py-2 rounded-full border border-emerald-500/20 backdrop-blur-sm">
                            <ShieldCheck className="text-emerald-400" size={20} />
                            <span className="text-sm font-semibold text-emerald-100 tracking-wide uppercase">Shariah Compliant Standard</span>
                        </div>
                        <h1 className="text-5xl lg:text-7xl font-bold text-white font-serif leading-tight">
                            The Composite <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-200">Wealth Standard</span>
                        </h1>
                        <p className="text-xl text-emerald-100/70 max-w-lg leading-relaxed">
                            Experience the perfect equilibrium of digital growth and physical stability. A unified basket of pending Bitcoin and gold Electronic Receipts.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <Link to="/login" className="bg-emerald-500 hover:bg-emerald-400 text-emerald-950 px-8 py-4 rounded-full font-bold text-lg transition-all shadow-xl shadow-emerald-500/10 flex items-center justify-center gap-2 hover:gap-3">
                                Start Investing <ArrowRight size={20} />
                            </Link>
                            <button className="bg-transparent text-white px-8 py-4 rounded-full font-bold text-lg border border-emerald-500/30 hover:bg-emerald-900/30 transition-all">
                                View Documentation
                            </button>
                        </div>
                    </div>

                    <div className="relative">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-3xl -z-10"></div>
                        <img src={heroImage} alt="Abstract Gold and Digital" className="rounded-3xl shadow-2xl border-2 border-emerald-500/20 transform rotate-[-3deg] hover:rotate-0 transition-transform duration-700 mx-auto max-w-md w-full object-cover h-[500px] relative z-10" />

                        {/* Floating Cards */}
                        <div className="absolute top-20 -right-4 bg-emerald-900/80 backdrop-blur-md p-4 rounded-xl shadow-xl border border-emerald-500/20 animate-bounce z-20" style={{ animationDuration: '3s' }}>
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-orange-500/20 rounded-full flex items-center justify-center text-orange-400">
                                    <TrendingUp size={20} />
                                </div>
                                <div>
                                    <p className="text-xs text-emerald-200/60 font-semibold uppercase">Growth Layer</p>
                                    <p className="font-bold text-white">Bitcoin (BTC)</p>
                                </div>
                            </div>
                        </div>

                        <div className="absolute bottom-20 -left-8 bg-emerald-900/80 backdrop-blur-md p-4 rounded-xl shadow-xl border border-emerald-500/20 animate-bounce z-20" style={{ animationDuration: '4s' }}>
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-yellow-500/20 rounded-full flex items-center justify-center text-yellow-400">
                                    <Lock size={20} />
                                </div>
                                <div>
                                    <p className="text-xs text-emerald-200/60 font-semibold uppercase">Anchor Layer</p>
                                    <p className="font-bold text-white">Gold (EGR)</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="py-20 bg-emerald-900/20">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <h2 className="text-4xl font-bold text-white font-serif mb-4">Institutional-Grade Infrastructure</h2>
                        <p className="text-emerald-100/70 text-lg">Built for the modern ethical investor, combining cutting-edge technology with timeless value.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <FeatureCard
                            icon={Globe}
                            title="Global Liquidity"
                            description="Access simplified liquidity across multiple international exchanges with our automated Triple-API routing system."
                        />
                        <FeatureCard
                            icon={ShieldCheck}
                            title="Shariah Compliant"
                            description="Every transaction is automatically audited against debt-to-asset ratios to ensure strict compliance with Islamic finance principles."
                        />
                        <FeatureCard
                            icon={Building2}
                            title="Tangible Backing"
                            description="Your portfolio is anchored by physical gold Electronic Receipts (EGRs), held in sovereign vaults in Mumbai and London."
                        />
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-emerald-950 border-t border-emerald-900 text-emerald-100/60 py-12">
                <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-center gap-3">
                        <img src="/logo.png" alt="Crypto Capillary Logo" className="w-8 h-8 rounded-full border border-emerald-500/20" />
                        <span className="text-white font-serif font-bold text-lg">CryptoCapillary</span>
                    </div>
                    <div className="flex gap-8 text-sm">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                        <a href="#" className="hover:text-white transition-colors">Compliance Disclosure</a>
                    </div>
                    <p className="text-xs">© 2024 CryptoCapillary Inc. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
}
