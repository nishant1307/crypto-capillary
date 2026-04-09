import React from 'react';
import { Building2, Globe, Server, CheckCircle2, AlertCircle } from 'lucide-react';

const ConnectionStatus = ({ icon: Icon, name, status, provider }) => (
    <div className="flex items-center justify-between p-6 bg-white border border-slate-100 rounded-xl shadow-sm hover:shadow-md transition-shadow">
        <div className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center ${status === 'connected' ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'
                }`}>
                <Icon size={24} />
            </div>
            <div>
                <h4 className="font-bold text-slate-900">{name}</h4>
                <p className="text-sm text-slate-500">Connected to: <span className="font-medium text-slate-700">{provider}</span></p>
            </div>
        </div>
        <div className="flex items-center gap-2">
            {status === 'connected' ? (
                <>
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
                    <span className="text-sm font-semibold text-emerald-600">Connected</span>
                </>
            ) : (
                <>
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]"></div>
                    <span className="text-sm font-semibold text-amber-600">Market Closed</span>
                </>
            )}
        </div>
    </div>
);

export default function Settings() {
    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900 font-serif">Settings & Integrations</h2>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8">
                <h3 className="text-lg font-bold text-slate-900 font-serif mb-6">Triple-API Architecture Status</h3>

                <div className="grid gap-4">
                    <ConnectionStatus
                        icon={Building2}
                        name="Banking Integration"
                        status="connected"
                        provider="First Abu Dhabi Bank API"
                    />
                    <ConnectionStatus
                        icon={Globe}
                        name="Crypto Exchange"
                        status="connected"
                        provider="Binance Institutional"
                    />
                    <ConnectionStatus
                        icon={Server}
                        name="Stock Broker (EGRs)"
                        status="connected"
                        provider="Interactive Brokers"
                    />
                    <ConnectionStatus
                        icon={Building2}
                        name="Commodities & Futures"
                        status="connected"
                        provider="ABC Capital Investment"
                    />
                </div>


            </div>
        </div>
    );
}
