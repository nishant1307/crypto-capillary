import React from 'react';
import { ArrowRight, FileText } from 'lucide-react';

const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-emerald-900">
            {/* Background Gradients */}
            <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-emerald-800/30 blur-[120px] rounded-full"></div>
            <div className="absolute bottom-0 left-0 w-[30%] h-[30%] bg-gold-500/10 blur-[100px] rounded-full"></div>

            <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center">
                {/* Text Content */}
                <div className="text-white space-y-6">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gold-500 text-xs font-semibold tracking-wider uppercase">
                        <span className="w-2 h-2 rounded-full bg-gold-500 animate-pulse"></span>
                        Halal Bitcoin. Anchored by Gold.
                    </div>

                    <h1 className="text-5xl md:text-7xl font-serif font-bold leading-tight">
                        The World's First <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-gold-600">Shariah-Compliant</span> Bitcoin Treasury.
                    </h1>

                    <p className="text-lg md:text-xl text-slate-300 max-w-lg leading-relaxed">
                        We strictly collateralize every Bitcoin purchase with a 15% physical gold reserve, ensuring your digital assets meet the tangible requirements of Islamic Finance.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 pt-4">
                        <button className="bg-gold-500 hover:bg-gold-600 text-emerald-900 font-bold py-4 px-8 rounded-full flex items-center justify-center gap-2 transition-transform hover:-translate-y-1 shadow-[0_4px_20px_rgba(212,175,55,0.4)]">
                            Create Your Basket <ArrowRight className="w-5 h-5" />
                        </button>
                        <button className="px-8 py-4 rounded-full border border-white/20 hover:bg-white/5 text-white flex items-center justify-center gap-2 transition-colors">
                            <FileText className="w-5 h-5" /> View Compliance Certificate
                        </button>
                    </div>

                    <div className="pt-8 flex items-center gap-4 text-xs text-slate-400">
                        <div className="flex -space-x-2">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="w-8 h-8 rounded-full bg-slate-700 border-2 border-emerald-900 flex items-center justify-center text-[10px]">U{i}</div>
                            ))}
                        </div>
                        <p>Trusted by 10,000+ investors worldwide.</p>
                    </div>
                </div>

                {/* Visual Content (3D Basket Placeholder) */}
                <div className="relative h-[600px] flex items-center justify-center">
                    {/* The "Glass Basket" Visualization */}
                    <div className="relative w-full max-w-md aspect-square">
                        {/* Floating Elements (Bitcoin) */}
                        <div className="absolute top-1/4 left-1/4 w-16 h-16 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center text-white font-bold text-2xl shadow-lg z-20 animate-bounce delay-100">₿</div>
                        <div className="absolute top-1/3 right-1/4 w-12 h-12 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg z-20 animate-bounce delay-300">₿</div>

                        {/* Checkmark Badge */}
                        <div className="absolute top-10 right-10 bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-xl flex items-center gap-3 z-30 animate-pulse">
                            <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center text-white">✓</div>
                            <div>
                                <div className="text-xs text-slate-300">Fatwa Status</div>
                                <div className="text-white font-bold">Approved</div>
                            </div>
                        </div>

                        {/* Main Glass Sphere */}
                        <div className="absolute inset-0 rounded-full bg-gradient-to-b from-white/10 to-transparent backdrop-blur-sm border border-white/10 shadow-2xl z-10"></div>

                        {/* Gold Base */}
                        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80%] h-24 bg-gradient-to-r from-yellow-600 via-yellow-400 to-yellow-600 rounded-lg shadow-2xl z-0 transform translate-y-8 flex items-center justify-center border-t border-yellow-200">
                            <span className="text-yellow-900 font-serif font-bold tracking-widest opacity-50">999.9 GOLD</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
