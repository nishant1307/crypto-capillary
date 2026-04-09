import React from 'react';
import { Landmark, ArrowRightLeft, Wallet } from 'lucide-react';

const HowItWorks = () => {
    return (
        <section id="how-it-works" className="py-24 bg-slate-50">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-4">The 3-Step Engine</h2>
                    <p className="text-slate-600">Automated compliance from deposit to custody.</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 relative">
                    {/* Connector Line (Desktop) */}
                    <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-slate-200 -z-0"></div>

                    {/* Step 1 */}
                    <div className="relative z-10 text-center">
                        <div className="w-24 h-24 mx-auto bg-white rounded-full shadow-md flex items-center justify-center mb-6 border-4 border-slate-50">
                            <Landmark className="w-10 h-10 text-emerald-900" />
                        </div>
                        <h3 className="text-xl font-bold mb-2">1. You Invest</h3>
                        <p className="text-slate-600 text-sm px-4">Deposit Fiat currency via your standard bank account transfer.</p>
                    </div>

                    {/* Step 2 */}
                    <div className="relative z-10 text-center">
                        <div className="w-24 h-24 mx-auto bg-emerald-900 rounded-full shadow-md flex items-center justify-center mb-6 border-4 border-slate-50 ring-4 ring-gold-500/20">
                            <ArrowRightLeft className="w-10 h-10 text-gold-500" />
                        </div>
                        <h3 className="text-xl font-bold mb-2">2. We Split</h3>
                        <p className="text-slate-600 text-sm px-4">Our API automatically routes 85% to Bitcoin and 15% to Regulated Gold Receipts.</p>
                    </div>

                    {/* Step 3 */}
                    <div className="relative z-10 text-center">
                        <div className="w-24 h-24 mx-auto bg-white rounded-full shadow-md flex items-center justify-center mb-6 border-4 border-slate-50">
                            <Wallet className="w-10 h-10 text-emerald-900" />
                        </div>
                        <h3 className="text-xl font-bold mb-2">3. You Own</h3>
                        <p className="text-slate-600 text-sm px-4">You receive a single 'Composite Basket'. You legally own the underlying assets.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
