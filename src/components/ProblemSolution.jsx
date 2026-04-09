import React from 'react';
import { Link2Off, Anchor } from 'lucide-react';

const ProblemSolution = () => {
    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-4">Why Bitcoin Needs Gold</h2>
                    <p className="text-slate-600 max-w-2xl mx-auto">To bridge the gap between digital speculation and tangible asset requirements.</p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {/* The Problem */}
                    <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-lg transition-shadow">
                        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center text-red-600 mb-6">
                            <Link2Off className="w-8 h-8" />
                        </div>
                        <h3 className="text-2xl font-serif font-bold text-slate-900 mb-4">Bitcoin is Intangible</h3>
                        <p className="text-slate-600 leading-relaxed mb-6">
                            Without physical backing, pure Bitcoin investments often struggle to meet strict Shariah standards for asset-based financing (Maliyah). It exists only as digital code, lacking inherent "weight".
                        </p>
                        <div className="text-sm font-semibold text-red-600 bg-red-50 inline-block px-3 py-1 rounded-full">
                            The Void
                        </div>
                    </div>

                    {/* The Solution */}
                    <div className="p-8 rounded-2xl bg-emerald-900 text-white shadow-xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/10 rounded-full blur-3xl group-hover:bg-gold-500/20 transition-colors"></div>

                        <div className="w-16 h-16 bg-gold-500/20 rounded-full flex items-center justify-center text-gold-500 mb-6 relative z-10">
                            <Anchor className="w-8 h-8" />
                        </div>
                        <h3 className="text-2xl font-serif font-bold text-white mb-4 relative z-10">We Add the Weight</h3>
                        <p className="text-slate-300 leading-relaxed mb-6 relative z-10">
                            By structurally pairing Bitcoin with Electronic Gold Receipts (EGRs), we transform speculative crypto into a composite, tangible asset class that respects Islamic principles.
                        </p>
                        <div className="text-sm font-semibold text-emerald-900 bg-gold-500 inline-block px-3 py-1 rounded-full relative z-10">
                            The Anchor
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProblemSolution;
