import React, { useState } from 'react';
import { DollarSign, PieChart } from 'lucide-react';

const Calculator = () => {
    const [amount, setAmount] = useState(10000);

    const btcAllocation = amount * 0.85;
    const goldAllocation = amount * 0.15;

    const btcPrice = 65000; // Mock price
    const goldPricePerGram = 75; // Mock price

    const btcAmount = (btcAllocation / btcPrice).toFixed(4);
    const goldGrams = (goldAllocation / goldPricePerGram).toFixed(1);

    return (
        <section id="pricing" className="py-24 bg-emerald-900 text-white">
            <div className="container mx-auto px-6 text-center">
                <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">See Your Allocation</h2>
                <p className="text-slate-300 mb-12">Visualize how your basket splits automatically.</p>

                <div className="max-w-4xl mx-auto bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 md:flex gap-12 items-center">

                    {/* Input Section */}
                    <div className="flex-1 text-left space-y-6">
                        <div>
                            <label className="block text-sm text-slate-400 mb-2">Total Investment Amount (AED)</label>
                            <div className="relative">
                                <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                                <input
                                    type="number"
                                    className="w-full bg-black/20 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-2xl font-bold text-white focus:outline-none focus:border-gold-500 transition-colors"
                                    value={amount}
                                    onChange={(e) => setAmount(Number(e.target.value))}
                                />
                            </div>
                        </div>
                        <div>
                            <input
                                type="range"
                                min="1000"
                                max="100000"
                                step="1000"
                                className="w-full h-2 bg-emerald-800 rounded-lg appearance-none cursor-pointer accent-gold-500"
                                value={amount}
                                onChange={(e) => setAmount(Number(e.target.value))}
                            />
                            <div className="flex justify-between text-xs text-slate-500 mt-2">
                                <span>3,670 AED</span>
                                <span>367,000 AED</span>
                            </div>
                        </div>
                    </div>

                    {/* Output Section */}
                    <div className="flex-1 mt-8 md:mt-0">
                        <div className="bg-white text-slate-900 rounded-xl p-6 shadow-2xl relative overflow-hidden">
                            <div className="space-y-4 relative z-10">
                                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-3 h-3 rounded-full bg-slate-800"></div>
                                        <div className="font-bold text-xl">{btcAllocation.toLocaleString()} AED</div>
                                    </div>
                                    <div className="flex justify-between items-center text-sm text-slate-500 mt-1">
                                        <span>Est. BTC</span>
                                        <span className="font-mono">{(btcAllocation / 95000 / 3.67).toFixed(8)}</span>
                                    </div>
                                </div>
                                <div className="bg-slate-50 p-4 rounded-lg">
                                    <div className="flex justify-between items-center mb-1">
                                        <span className="text-slate-600 font-medium">Gold Allocation</span>
                                        <span className="text-emerald-600 text-sm font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">15%</span>
                                    </div>
                                    <div className="flex justify-between items-end">
                                        <Package size={24} className="text-gold-500 mb-1" />
                                        <div className="font-bold text-xl text-gold-600">{goldAllocation.toLocaleString()} AED</div>
                                        <div className="text-xs text-slate-500">{goldGrams}g Gold</div>
                                    </div>
                                </div>
                            </div>

                            {/* Badge */}
                            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-center gap-2 text-emerald-700 bg-emerald-50 rounded-lg py-2">
                                <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                                <span className="text-sm font-bold">Shariah Compliant Status: ACTIVE</span>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Calculator;
