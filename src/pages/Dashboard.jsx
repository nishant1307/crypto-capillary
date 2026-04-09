import React, { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import {
    TrendingUp,
    ShieldCheck,
    ArrowUpRight,
    ArrowDownLeft,
    MoreHorizontal,
    Plus,
    Building,
    ArrowRight
} from 'lucide-react';
import InvestmentWizard from '../components/InvestmentWizard';

const initialData = [
    { name: 'Bitcoin Growth', value: 85, color: '#F7931A' },
    { name: 'Gold Anchor', value: 15, color: '#d4af37' },
];

const ActivityItem = ({ type, title, amount, date }) => (
    <div className="flex items-center justify-between py-4 border-b border-slate-100 last:border-0 hover:bg-slate-50 px-4 rounded-lg transition-colors -mx-4">
        <div className="flex items-center gap-4">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${type === 'buy' ? 'bg-emerald-100 text-emerald-600' :
                type === 'sell' ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'
                }`}>
                {type === 'buy' ? <ArrowDownLeft size={20} /> : <ArrowUpRight size={20} />}
            </div>
            <div>
                <p className="font-semibold text-slate-900">{title}</p>
                <p className="text-sm text-slate-500">{date}</p>
            </div>
        </div>
        <div className="text-right">
            <p className={`font-medium ${type === 'buy' ? 'text-emerald-600' : 'text-slate-900'}`}>
                {type === 'buy' ? '+' : ''}{amount}
            </p>
            <button className="text-slate-400 hover:text-slate-600">
                <MoreHorizontal size={16} />
            </button>
        </div>
    </div>
);



export default function Dashboard() {
    const [isWizardOpen, setIsWizardOpen] = useState(false);
    const [goldPrice, setGoldPrice] = useState(4200.00);
    const [btcPrice, setBtcPrice] = useState(90000.00);

    // Simulate Real-time Updates
    useEffect(() => {
        const interval = setInterval(() => {
            setGoldPrice(prev => prev + (Math.random() - 0.5) * 2);
            setBtcPrice(prev => prev + (Math.random() - 0.5) * 50);
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    return (
        <>
            <div className="space-y-6">
                {/* Top Section: Portfolio Card & Compliance */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 bg-gradient-to-br from-emerald-900 to-emerald-950 rounded-2xl p-8 text-white relative overflow-hidden shadow-xl">
                        {/* Background Pattern */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>

                        <div className="relative z-10 flex justify-between items-start mb-8">
                            <div>
                                <p className="text-emerald-200/80 font-medium mb-1">Total CCJ Token Value</p>
                                <h2 className="text-4xl font-bold font-serif table-nums">422,050.00 AED</h2>
                            </div>
                            <div className="flex items-center gap-2 bg-emerald-800/50 backdrop-blur-sm px-3 py-1.5 rounded-full border border-emerald-700/50">
                                <TrendingUp size={16} className="text-emerald-400" />
                                <span className="text-emerald-400 font-medium">+5.4%</span>
                                <span className="text-emerald-200/60 text-sm">24h</span>
                            </div>
                        </div>

                        <div className="relative z-10 flex gap-4">
                            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-lg border border-white/10">
                                <ShieldCheck className="text-gold-500" size={20} />
                                <span className="font-medium text-white">Shariah Compliant</span>
                                <span className="text-emerald-200/60 text-sm border-l border-emerald-200/20 pl-2 ml-2">15.2% Backed</span>
                            </div>

                            {/* Real-time Indicator */}
                            <div className="inline-flex items-center gap-3 bg-white/5 backdrop-blur-md px-4 py-2 rounded-lg border border-white/5 ml-auto">
                                <div className="text-right">
                                    <p className="text-xs text-secondary-gold font-bold flex items-center justify-end gap-1">
                                        <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                                        LIVE GOLD
                                    </p>
                                    <p className="font-mono text-sm">${goldPrice.toFixed(2)}</p>
                                </div>
                                <div className="h-8 w-px bg-white/10"></div>
                                <div>
                                    <p className="text-xs text-bitcoin font-bold flex items-center gap-1">
                                        <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                                        LIVE BTC
                                    </p>
                                    <p className="font-mono text-sm">${btcPrice.toFixed(2)}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col justify-center items-center">
                        <h3 className="text-lg font-bold text-slate-900 mb-4 font-serif">CCJ Composition</h3>
                        <div className="h-48 w-full relative">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={initialData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={80}
                                        paddingAngle={2}
                                        dataKey="value"
                                        stroke="none"
                                    >
                                        {initialData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                </PieChart>
                            </ResponsiveContainer>
                            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                <div className="text-center">
                                    <p className="text-2xl font-bold text-slate-900">100%</p>
                                    <p className="text-xs text-slate-500">Allocated</p>
                                </div>
                            </div>
                        </div>
                        <div className="flex gap-4 mt-2">
                            <div className="flex items-center gap-2 text-sm">
                                <div className="w-3 h-3 rounded-full bg-bitcoin"></div>
                                <span className="text-slate-600">Bitcoin</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                                <div className="w-3 h-3 rounded-full bg-gold-500"></div>
                                <span className="text-slate-600">Gold</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Developer Projects Section Removed - Moved to Marketplace */}

                {/* Recent Activity */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-bold text-slate-900 font-serif">Recent Activity</h3>
                        <button className="text-emerald-900 text-sm font-medium hover:underline">View All</button>
                    </div>
                    <div className="space-y-2">
                        <ActivityItem
                            type="rebalance"
                            title="Auto-Rebalance Executed"
                            amount="Sold 0.01 BTC -> Bought 5 EGR"
                            date="Today, 2:30 PM"
                        />
                        <ActivityItem
                            type="buy"
                            title="Deposit Received"
                            amount="+36,700.00 AED"
                            date="Yesterday, 9:00 AM"
                        />
                        <ActivityItem
                            type="buy"
                            title="CCJ Tokens Purchased"
                            amount="Initial Allocation"
                            date="Dec 8, 2024"
                        />
                    </div>
                </div>
            </div>

            {/* Floating Action Button */}
            <div className="fixed bottom-8 right-8 z-40">
                <button
                    onClick={() => setIsWizardOpen(true)}
                    className="bg-emerald-900 text-white px-6 py-4 rounded-full font-bold shadow-2xl hover:bg-emerald-800 transition-all transform hover:scale-105 flex items-center gap-2 group ring-4 ring-emerald-900/20"
                >
                    <Plus size={24} className="group-hover:rotate-90 transition-transform duration-300" />
                    Invest Funds
                </button>
            </div>

            <InvestmentWizard
                isOpen={isWizardOpen}
                onClose={() => setIsWizardOpen(false)}
            />
        </>
    );
}
