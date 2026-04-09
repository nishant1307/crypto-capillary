import React from 'react';
import { Building2, ArrowUpRight, ArrowDownLeft, Download, Wallet, CreditCard, History } from 'lucide-react';

const TransactionRow = ({ type, amount, status, date, counterparty, id }) => (
    <div className="flex items-center justify-between p-4 hover:bg-slate-50 rounded-lg transition-colors border-b border-slate-100 last:border-0">
        <div className="flex items-center gap-4">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${type === 'deposit' ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-600'
                }`}>
                {type === 'deposit' ? <ArrowDownLeft size={20} /> : <ArrowUpRight size={20} />}
            </div>
            <div>
                <p className="font-semibold text-slate-900">{counterparty}</p>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span>{date}</span>
                    <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                    <span>ID: {id}</span>
                </div>
            </div>
        </div>
        <div className="text-right">
            <p className={`font-bold ${type === 'deposit' ? 'text-emerald-600' : 'text-slate-900'}`}>
                {type === 'deposit' ? '+' : '-'} {amount} AED
            </p>
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${status === 'Completed' ? 'bg-emerald-100 text-emerald-700' : 'bg-yellow-100 text-yellow-700'
                }`}>
                {status}
            </span>
        </div>
    </div>
);

export default function Banking() {
    return (
        <div className="space-y-8">
            <header>
                <h1 className="text-3xl font-bold text-slate-900 font-serif">Banking & Fiat Gateway</h1>
                <p className="text-slate-500 mt-2">Manage your institutional fiat liquidity and bank connections.</p>
            </header>

            <div className="grid lg:grid-cols-2 gap-8">
                {/* Bank Account Card */}
                <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-8 text-white relative overflow-hidden shadow-2xl">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>

                    <div className="relative z-10">
                        <div className="flex justify-between items-start mb-12">
                            <div>
                                <h3 className="text-slate-400 font-medium mb-1">Linked Institutional Account</h3>
                                <div className="flex items-center gap-2">
                                    <Building2 className="text-gold-500" size={24} />
                                    <span className="text-xl font-bold font-serif">First Abu Dhabi Bank</span>
                                </div>
                            </div>
                            <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                                Connected
                            </span>
                        </div>

                        <div className="space-y-6">
                            <div>
                                <p className="text-slate-400 text-sm mb-1">IBAN</p>
                                <p className="font-mono text-xl tracking-wider">AE29 1234 5678 9012 3456 78</p>
                            </div>

                            <div className="flex gap-8">
                                <div>
                                    <p className="text-slate-400 text-sm mb-1">Available Balance (AED)</p>
                                    <p className="text-3xl font-bold text-white">4,250,000.00</p>
                                </div>
                                <div>


                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                        <button className="bg-emerald-900 text-white p-6 rounded-xl hover:bg-emerald-800 transition-all shadow-lg shadow-emerald-900/10 text-left group">
                            <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                <ArrowDownLeft className="text-gold-500" size={24} />
                            </div>
                            <h3 className="font-bold text-lg">Deposit Funds</h3>
                            <p className="text-emerald-200/60 text-sm">Via Wire Transfer</p>
                        </button>

                        <button className="bg-white border border-slate-200 text-slate-900 p-6 rounded-xl hover:border-gold-500/50 hover:shadow-lg transition-all text-left group">
                            <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                <ArrowUpRight className="text-slate-600" size={24} />
                            </div>
                            <h3 className="font-bold text-lg">Withdraw</h3>
                            <p className="text-slate-500 text-sm">To Linked Account</p>
                        </button>
                    </div>

                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                        <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                            <History size={20} className="text-emerald-900" />
                            Recent Activity
                        </h3>
                        <div className="space-y-2">
                            <TransactionRow
                                type="deposit"
                                amount="850,000.00"
                                status="Completed"
                                date="Today, 10:23 AM"
                                counterparty="FAB Commercial Banking"
                                id="TRX-88239"
                            />
                            <TransactionRow
                                type="withdrawal"
                                amount="125,000.00"
                                status="Pending"
                                date="Yesterday"
                                counterparty="Operational Expenses"
                                id="TRX-88210"
                            />
                            <TransactionRow
                                type="deposit"
                                amount="2,000,000.00"
                                status="Completed"
                                date="Dec 8, 2024"
                                counterparty="FAB Treasury"
                                id="TRX-87992"
                            />
                        </div>
                        <button className="w-full mt-6 py-3 text-sm font-bold text-emerald-900 hover:bg-emerald-50 rounded-lg transition-colors flex items-center justify-center gap-2">
                            <Download size={16} /> Download Monthly Statement
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
