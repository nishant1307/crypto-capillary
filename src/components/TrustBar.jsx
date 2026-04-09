import React from 'react';
import { Shield, Lock, Activity } from 'lucide-react';

const TrustBar = () => {
    return (
        <section className="bg-slate-50 py-12 border-b border-gray-200">
            <div className="container mx-auto px-6">

                {/* Logos */}
                <div className="flex flex-wrap justify-center gap-12 mb-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                    {['Global Gold Exchange', 'Islamic Finance Bd', 'SecureCustody Inc', 'Regulator Auth'].map((name, i) => (
                        <div key={i} className="text-xl font-bold text-slate-400 font-serif">{name}</div>
                    ))}
                </div>

                {/* Stats Grid */}
                <div className="grid md:grid-cols-3 gap-8">
                    <div className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm border border-slate-100">
                        <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700">
                            <Shield className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-900">100% Physically Backed</h3>
                            <p className="text-sm text-slate-500">Audited Gold Reserves</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm border border-slate-100">
                        <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700">
                            <Lock className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-900">0% Smart Contract Risk</h3>
                            <p className="text-sm text-slate-500">Regulated Exchange Assets</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm border border-slate-100">
                        <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700">
                            <Activity className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-900">24/7 Auto-Rebalancing</h3>
                            <p className="text-sm text-slate-500">Maintains 85/15 Split</p>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default TrustBar;
