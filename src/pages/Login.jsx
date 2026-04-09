import React, { useState } from 'react';
import { ArrowRight, Lock, ArrowLeft } from 'lucide-react';

export default function Login({ onLogin }) {
    const [view, setView] = useState('landing'); // landing, investor, institutional
    const [loading, setLoading] = useState(false);

    const handleLoginSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        const username = view === 'institutional' ? 'RM' : 'Adil';

        // Simulate API call
        setTimeout(() => {
            onLogin(username);
        }, 1000);
    };

    return (
        <div className="min-h-screen bg-emerald-900 flex items-center justify-center p-6 relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-800/20 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>

            <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden relative z-10 animate-in fade-in zoom-in duration-500">
                <div className="p-8">
                    <div className="text-center mb-8">
                        <img src="/logo.png" alt="Crypto Capillary Logo" className="w-16 h-16 rounded-full mx-auto mb-4 shadow-lg" />
                        <h1 className="text-2xl font-bold text-slate-900 font-serif mb-2">CryptoCapillary</h1>
                        <p className="text-slate-500">Wealth Management Portal</p>
                    </div>

                    {view === 'landing' ? (
                        <div className="space-y-4 animate-in slide-in-from-right duration-300">
                            <button
                                onClick={() => setView('investor')}
                                className="w-full bg-emerald-900 text-white font-semibold py-4 rounded-xl hover:bg-emerald-800 focus:ring-4 focus:ring-emerald-900/20 transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-900/20"
                            >
                                Get Started <ArrowRight size={20} />
                            </button>

                            <div className="relative py-4">
                                <div className="absolute inset-0 flex items-center">
                                    <div className="w-full border-t border-slate-100"></div>
                                </div>
                                <div className="relative flex justify-center text-sm">
                                    <span className="px-2 bg-white text-slate-400">or</span>
                                </div>
                            </div>

                            <button
                                onClick={() => setView('institutional')}
                                className="w-full bg-white text-slate-600 font-medium py-3 rounded-xl border border-slate-200 hover:bg-slate-50 hover:text-emerald-900 transition-all flex items-center justify-center gap-2"
                            >
                                <Lock size={16} /> Institutional Login
                            </button>
                        </div>
                    ) : (
                        <form onSubmit={handleLoginSubmit} className="space-y-6 animate-in slide-in-from-right duration-300">
                            <div className="flex items-center gap-2 text-sm text-slate-500 mb-4 cursor-pointer hover:text-emerald-900 transition-colors" onClick={() => setView('landing')}>
                                <ArrowLeft size={16} /> Back to options
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">
                                    User ID
                                </label>
                                <input
                                    type="text"
                                    defaultValue={view === 'institutional' ? 'RM' : 'Adil'}
                                    readOnly={false}
                                    name="username"
                                    className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                                    placeholder="Enter your ID"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">
                                    Password
                                </label>
                                <div className="relative">
                                    <input
                                        type="password"
                                        defaultValue="password"
                                        className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                                        placeholder="Enter your password"
                                    />
                                    <Lock className="absolute right-3 top-3.5 text-slate-400" size={18} />
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-emerald-900 text-white font-semibold py-3.5 rounded-lg hover:bg-emerald-800 focus:ring-4 focus:ring-emerald-900/20 transition-all flex items-center justify-center gap-2"
                            >
                                {loading ? (
                                    'Authenticating...'
                                ) : (
                                    <>
                                        Access Dashboard <ArrowRight size={20} />
                                    </>
                                )}
                            </button>
                        </form>
                    )}

                    <div className="mt-8 pt-6 border-t border-slate-100 text-center">
                        <p className="text-xs text-slate-400">
                            By accessing this portal, you agree to our Terms of Service and Privacy Policy. All activities are monitored.
                        </p>
                    </div>
                </div>

                <div className="h-2 bg-gradient-to-r from-emerald-900 via-gold-500 to-emerald-900"></div>
            </div>
        </div>
    );
}
