import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, Clock } from 'lucide-react';

export default function InvestmentWizard({ isOpen, onClose }) {
    const [step, setStep] = useState(1);
    const [amount, setAmount] = useState(36700);
    const [isProcessing, setIsProcessing] = useState(false);

    if (!isOpen) return null;

    const nextStep = () => setStep(step + 1);
    const prevStep = () => setStep(step - 1);

    const handleInvest = () => {
        setIsProcessing(true);
        setTimeout(() => {
            setIsProcessing(false);
            nextStep();
        }, 2000);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden"
            >
                <div className="flex items-center justify-between p-6 border-b border-slate-100">
                    <h2 className="text-xl font-bold text-slate-900 font-serif">Purchase CCJ Token</h2>
                    <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                        <X size={20} className="text-slate-500" />
                    </button>
                </div>

                <div className="p-8">
                    {/* Progress Steps */}
                    <div className="flex items-center justify-between mb-8 max-w-xs mx-auto">
                        {[1, 2, 3, 4].map((s) => (
                            <div key={s} className="flex items-center">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-colors ${step >= s ? 'bg-emerald-900 text-gold-500' : 'bg-slate-100 text-slate-400'
                                    }`}>
                                    {s}
                                </div>
                                {s < 4 && (
                                    <div className={`w-12 h-1 mx-2 rounded-full transition-colors ${step > s ? 'bg-emerald-900' : 'bg-slate-100'
                                        }`} />
                                )}
                            </div>
                        ))}
                    </div>

                    <div className="min-h-[300px]">
                        {/* Step 1: Funding Source */}
                        {step === 1 && (
                            <div className="space-y-6">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Select Funding Source</label>
                                    <div className="p-4 border border-emerald-900/20 bg-emerald-50 rounded-lg flex items-center justify-between cursor-pointer ring-2 ring-emerald-900 ring-offset-2">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-blue-900 rounded text-white flex items-center justify-center font-bold">IB</div>
                                            <div>
                                                <p className="font-semibold text-slate-900">First Abu Dhabi Bank (...5678)</p>
                                                <p className="text-sm text-slate-500">Available: 183,500.00 AED</p>
                                            </div>
                                        </div>
                                        <div className="w-4 h-4 bg-emerald-900 rounded-full border-2 border-white ring-2 ring-emerald-900"></div>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Investment Amount</label>
                                    <div className="relative">
                                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 text-sm font-bold">AED</span>
                                        <input
                                            type="number"
                                            value={amount}
                                            onChange={(e) => setAmount(Number(e.target.value))}
                                            className="w-full pl-14 pr-4 py-4 text-2xl font-bold text-slate-900 border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Step 2: The Split Preview */}
                        {step === 2 && (
                            <div className="text-center">
                                <h3 className="text-lg font-semibold text-slate-900 mb-8">CCJ Token Composition</h3>

                                <div className="relative flex flex-col justify-center items-center mb-8">
                                    {/* Source */}
                                    <div className="text-center z-10">
                                        <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-2 border-2 border-slate-200">
                                            <span className="font-bold text-slate-700 text-xs">AED</span>
                                        </div>
                                        <p className="font-medium">{amount.toLocaleString()} AED</p>
                                    </div>

                                    {/* Flow Lines */}
                                    <svg className="absolute top-24 left-1/2 -translate-x-1/2 w-64 h-32 pointer-events-none">
                                        <motion.path
                                            d="M 128 0 Q 128 32 32 64"
                                            fill="none"
                                            stroke="#F7931A"
                                            strokeWidth="2"
                                            initial={{ pathLength: 0 }}
                                            animate={{ pathLength: 1 }}
                                            transition={{ duration: 1 }}
                                        />
                                        <motion.path
                                            d="M 128 0 Q 128 32 224 64"
                                            fill="none"
                                            stroke="#d4af37"
                                            strokeWidth="2"
                                            initial={{ pathLength: 0 }}
                                            animate={{ pathLength: 1 }}
                                            transition={{ duration: 1 }}
                                        />
                                    </svg>

                                    {/* Targets */}
                                    <div className="flex gap-24 pt-20">
                                        <motion.div
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: 0.5 }}
                                            className="text-center"
                                        >
                                            <div className="w-14 h-14 bg-bitcoin/10 rounded-full flex items-center justify-center mx-auto mb-2 border border-bitcoin">
                                                <span className="font-bold text-bitcoin">BTC</span>
                                            </div>
                                            <p className="font-bold text-slate-900">{(amount * 0.85).toLocaleString()} AED</p>
                                            <p className="text-xs text-slate-500">Bitcoin Growth</p>
                                        </motion.div>

                                        <motion.div
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: 0.5 }}
                                            className="text-center"
                                        >
                                            <div className="w-14 h-14 bg-gold-400/10 rounded-full flex items-center justify-center mx-auto mb-2 border border-gold-500">
                                                <span className="font-bold text-gold-600">EGR</span>
                                            </div>
                                            <p className="font-bold text-slate-900">{(amount * 0.15).toLocaleString()} AED</p>
                                            <p className="text-xs text-slate-500">Gold Anchor</p>
                                        </motion.div>
                                    </div>
                                </div>

                                <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-lg flex items-start gap-3 text-left">
                                    <CheckCircle className="text-emerald-600 mt-1 shrink-0" size={18} />
                                    <p className="text-sm text-emerald-800">
                                        This allocation (85/15) ensures immediate <span className="font-semibold">Shariah Compliance</span> and maintains the required debt-to-asset ratio.
                                    </p>
                                </div>
                            </div>
                        )}

                        {/* Step 3: Review */}
                        {step === 3 && (
                            <div className="space-y-6">
                                <div className="bg-slate-50 rounded-lg p-6 space-y-4">
                                    <div className="flex justify-between items-center pb-4 border-b border-slate-200">
                                        <span className="text-slate-600">Total Investment</span>
                                        <span className="text-xl font-bold text-slate-900">{amount.toLocaleString()} AED</span>
                                    </div>

                                    <div className="space-y-2">
                                        <div className="flex justify-between items-center text-sm">
                                            <span className="text-slate-500">Bitcoin Allocation (85%)</span>
                                            <span className="font-medium text-slate-900">{(amount * 0.85).toLocaleString()} AED</span>
                                        </div>
                                        <div className="flex justify-between items-center text-sm">
                                            <span className="text-slate-500">Est. BTC Amount</span>
                                            <span className="font-mono text-slate-600">0.1245 BTC</span>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <div className="flex justify-between items-center text-sm">
                                            <span className="text-slate-500">Gold Allocation (15%)</span>
                                            <span className="font-medium text-slate-900">{(amount * 0.15).toLocaleString()} AED</span>
                                        </div>
                                        <div className="flex justify-between items-center text-sm">
                                            <span className="text-slate-500">Est. EGR Units</span>
                                            <span className="font-mono text-slate-600">15.2 Units</span>
                                        </div>
                                    </div>

                                    <div className="pt-4 border-t border-slate-200 flex justify-between items-center text-sm text-slate-500">
                                        <span>Transaction Fee</span>
                                        <span>45.88 AED</span>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Step 4: Success */}
                        {step === 4 && (
                            <div className="text-center py-8">
                                <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <CheckCircle className="text-emerald-600 w-10 h-10" />
                                </div>
                                <h3 className="text-2xl font-bold text-slate-900 mb-2 font-serif">Purchase Successful</h3>
                                <p className="text-slate-500 mb-8 max-w-md mx-auto">
                                    Your portfolio has been rebalanced. Both Bitcoin and Gold EGR units have been successfully allocated to your account.
                                </p>

                                <div className="bg-slate-50 rounded-lg p-4 max-w-sm mx-auto text-left space-y-3">
                                    <div className="flex items-center gap-3">
                                        <div className="w-2 h-2 rounded-full bg-green-500"></div>
                                        <span className="text-sm text-slate-600 flex-1">Bitcoin Purchase</span>
                                        <span className="text-sm font-semibold text-slate-900">Completed</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="w-2 h-2 rounded-full bg-green-500"></div>
                                        <span className="text-sm text-slate-600 flex-1">Gold EGR Purchase</span>
                                        <span className="text-sm font-semibold text-slate-900">Completed</span>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                <div className="p-6 border-t border-slate-100 bg-slate-50 flex justify-between">
                    {step < 4 ? (
                        <>
                            <button
                                onClick={prevStep}
                                disabled={step === 1}
                                className={`px-6 py-2.5 rounded-lg font-medium transition-colors ${step === 1 ? 'text-slate-300 cursor-not-allowed' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
                                    }`}
                            >
                                Back
                            </button>
                            <button
                                onClick={step === 3 ? handleInvest : nextStep}
                                disabled={isProcessing}
                                className="bg-emerald-900 text-white px-8 py-2.5 rounded-lg font-medium hover:bg-emerald-800 transition-all shadow-lg shadow-emerald-900/10 flex items-center gap-2"
                            >
                                {isProcessing ? 'Processing...' : step === 3 ? 'Confirm & Execute' : 'Continue'}
                            </button>
                        </>
                    ) : (
                        <button
                            onClick={onClose}
                            className="w-full bg-emerald-900 text-white px-6 py-3 rounded-lg font-medium hover:bg-emerald-800 transition-all shadow-lg"
                        >
                            Return to Dashboard
                        </button>
                    )}
                </div>
            </motion.div>
        </div>
    );
}
