import React from 'react';
import { Check, X } from 'lucide-react';

const NoTokenGuarantee = () => {
    return (
        <section id="compliance" className="py-24 bg-white">
            <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

                {/* Text */}
                <div>
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-6">Real Gold. Not Crypto Tokens.</h2>
                    <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                        We do not use PAXG, Tether Gold, or offshore stablecoins. We use Electronic Gold Receipts (EGRs) traded on national stock exchanges and held in your Demat account.
                    </p>
                    <button className="text-emerald-900 font-bold border-b-2 border-gold-500 hover:text-emerald-700 transition-colors">
                        Read the Fatwa Certificate &rarr;
                    </button>
                </div>

                {/* Comparison Table */}
                <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100">
                    <h3 className="font-serif font-bold text-xl mb-6">The Safety Check</h3>

                    <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 bg-white rounded-lg shadow-sm border border-red-100 opacity-60">
                            <span className="font-medium text-slate-500">Crypto Tokens (PAXG, etc)</span>
                            <div className="flex gap-2 text-xs">
                                <span className="flex items-center gap-1 text-red-500"><X size={14} /> Smart Contract Risk</span>
                            </div>
                        </div>

                        <div className="flex items-center justify-between p-4 bg-emerald-900 text-white rounded-lg shadow-lg scale-105 border border-gold-500/30 relative overflow-hidden">
                            <div className="absolute inset-0 bg-gold-500/10"></div>
                            <span className="font-bold relative z-10">CryptoCapillary EGRs</span>
                            <div className="flex gap-3 text-xs relative z-10">
                                <span className="flex items-center gap-1 text-gold-400"><Check size={14} /> Govt Regulated</span>
                                <span className="flex items-center gap-1 text-gold-400"><Check size={14} /> Auditable Vaults</span>
                            </div>
                        </div>
                    </div>
                    <p className="text-xs text-slate-400 mt-6 text-center italic">*Custody held by SEBI regulated depositories.</p>
                </div>

            </div>
        </section>
    );
};

export default NoTokenGuarantee;
