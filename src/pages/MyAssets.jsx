import React, { useState } from 'react';
import { ExternalLink, Package, Receipt, ArrowRight } from 'lucide-react';

export default function MyAssets() {
    const [activeTab, setActiveTab] = useState('bitcoin');
    const [isReceiptModalOpen, setIsReceiptModalOpen] = useState(false);
    const [selectedReceipt, setSelectedReceipt] = useState(null);

    const openReceipt = (receipt) => {
        setSelectedReceipt(receipt);
        setIsReceiptModalOpen(true);
    };

    const ReceiptModal = ({ receipt, isOpen, onClose }) => {
        if (!isOpen || !receipt) return null;
        return (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
                <div className="relative bg-white rounded-xl shadow-2xl max-w-md w-full p-6 animate-fadeIn">
                    <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600">
                        <Receipt size={20} />
                    </button>

                    <div className="text-center mb-6">
                        <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-3">
                            <Receipt size={24} />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 font-serif">Electronic Receipt</h3>
                        <p className="text-sm text-slate-500">Transaction Details</p>
                    </div>

                    <div className="space-y-4 border-t border-b border-slate-100 py-4 mb-6">
                        <div className="flex justify-between">
                            <span className="text-slate-500 text-sm">Reference ID</span>
                            <span className="font-mono text-sm font-medium text-slate-900">{receipt.ref}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-slate-500 text-sm">Item</span>
                            <span className="text-sm font-medium text-slate-900 flex items-center gap-1">
                                <Package size={14} className="text-gold-500" />
                                {receipt.purity} Gold ({receipt.quantity})
                            </span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-slate-500 text-sm">Date</span>
                            <span className="text-sm font-medium text-slate-900">Dec 10, 2024</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-slate-500 text-sm">Vault Location</span>
                            <span className="text-sm font-medium text-slate-900 text-right">{receipt.location}</span>
                        </div>
                    </div>

                    <div className="bg-slate-50 rounded-lg p-4 text-center">
                        <p className="text-xs text-slate-500 mb-1">Authenticated by</p>
                        <p className="font-bold text-slate-700 flex items-center justify-center gap-2">
                            Interactive Brokers <span className="text-emerald-500">✓</span>
                        </p>
                    </div>

                    <button
                        onClick={onClose}
                        className="w-full mt-6 bg-slate-900 text-white rounded-lg py-3 font-medium hover:bg-slate-800 transition-colors"
                    >
                        Close Receipt
                    </button>
                </div>
            </div>
        );
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-slate-900 font-serif">My Assets & Proof</h2>
                <div className="bg-white rounded-lg p-1 shadow-sm border border-slate-200">
                    <button
                        onClick={() => setActiveTab('bitcoin')}
                        className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'bitcoin'
                            ? 'bg-emerald-900 text-white shadow-sm'
                            : 'text-slate-600 hover:text-emerald-900'
                            }`}
                    >
                        Bitcoin Layer
                    </button>
                    <button
                        onClick={() => setActiveTab('gold')}
                        className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'gold'
                            ? 'bg-gold-500 text-emerald-900 shadow-sm'
                            : 'text-slate-600 hover:text-gold-600'
                            }`}
                    >
                        Gold Anchor Layer
                    </button>
                </div>
            </div>

            {activeTab === 'bitcoin' ? (
                <div className="space-y-6 animate-fadeIn">
                    <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100">
                        <div className="flex items-start justify-between mb-8">
                            <div>
                                <p className="text-slate-500 text-sm font-medium uppercase tracking-wide mb-1">Total BTC Holdings</p>
                                <div className="flex items-baseline gap-2">
                                    <h3 className="text-4xl font-bold text-slate-900 font-mono">1.24500000</h3>
                                    <span className="text-xl font-bold text-bitcoin">BTC</span>
                                </div>
                                <p className="text-slate-400 text-sm mt-2">≈ 357,640.00 AED</p>
                            </div>
                            <div className="w-16 h-16 bg-bitcoin/10 rounded-2xl flex items-center justify-center border border-bitcoin/20">
                                <span className="text-2xl font-bold text-bitcoin">₿</span>
                            </div>
                        </div>

                        <div className="bg-slate-50 rounded-xl p-6 border border-slate-200 space-y-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="font-semibold text-slate-900">Custody Information</p>
                                    <p className="text-sm text-slate-500">Assets are held in segregated cold storage with institutional-grade security.</p>
                                </div>
                                <div className="text-right">
                                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold uppercase tracking-wide">
                                        Verified
                                    </span>
                                </div>
                            </div>

                            <div className="h-px bg-slate-200" />

                            <div>
                                <p className="text-xs text-slate-500 mb-2 font-mono">CUSTODIAN ADDRESS</p>
                                <div className="flex items-center gap-3">
                                    <code className="bg-white px-3 py-2 rounded border border-slate-200 text-sm font-mono text-slate-600 flex-1 break-all">
                                        bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh
                                    </code>
                                    <a href="#" className="flex-shrink-0 text-emerald-900 hover:text-emerald-700 p-2 hover:bg-emerald-50 rounded-lg transition-colors" title="View on Blockchain">
                                        <ExternalLink size={20} />
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="space-y-6 animate-fadeIn">
                    <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-gold-400/5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>

                        <div className="relative z-10 flex items-start justify-between mb-8">
                            <div>
                                <p className="text-slate-500 text-sm font-medium uppercase tracking-wide mb-1">Total Electronic Gold Receipts</p>
                                <div className="flex items-baseline gap-2">
                                    <h3 className="text-4xl font-bold text-slate-900 font-serif">150.00</h3>
                                    <span className="text-xl font-bold text-gold-600">grams</span>
                                </div>
                                <p className="text-slate-400 text-sm mt-2">≈ 64,410.00 AED (999 Purity)</p>
                            </div>
                            <div className="w-16 h-16 bg-gold-400/10 rounded-2xl flex items-center justify-center border border-gold-500/20 shadow-inner shadow-gold-100">
                                <Package size={32} className="text-gold-600" />
                            </div>
                        </div>

                        <div className="overflow-hidden rounded-xl border border-slate-200">
                            <table className="w-full text-left bg-white">
                                <thead className="bg-slate-50 border-b border-slate-200">
                                    <tr>
                                        <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">ISIN / Ref</th>
                                        <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Purity</th>
                                        <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Quantity</th>
                                        <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Vault Location</th>
                                        <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    <tr className="hover:bg-slate-50 transition-colors">
                                        <td className="px-6 py-4 font-mono text-sm text-slate-600">IN00001234</td>
                                        <td className="px-6 py-4 text-sm font-medium text-gold-600">999 (24K)</td>
                                        <td className="px-6 py-4 text-sm text-slate-900 font-medium">50g</td>
                                        <td className="px-6 py-4 text-sm text-slate-600">Mumbai Free Trade Zone</td>
                                        <td className="px-6 py-4">
                                            <button
                                                onClick={() => openReceipt({ ref: 'IN00001234', purity: '999 (24K)', quantity: '50g', location: 'Mumbai Free Trade Zone' })}
                                                className="text-emerald-900 text-xs font-bold hover:underline flex items-center gap-1"
                                            >
                                                <Receipt size={14} /> View Receipt
                                            </button>
                                        </td>
                                    </tr>
                                    <tr className="hover:bg-slate-50 transition-colors">
                                        <td className="px-6 py-4 font-mono text-sm text-slate-600">IN00005678</td>
                                        <td className="px-6 py-4 text-sm font-medium text-gold-600">995 (22K)</td>
                                        <td className="px-6 py-4 text-sm text-slate-900 font-medium">100g</td>
                                        <td className="px-6 py-4 text-sm text-slate-600">London Bullion Market</td>
                                        <td className="px-6 py-4">
                                            <button
                                                onClick={() => openReceipt({ ref: 'IN00005678', purity: '995 (22K)', quantity: '100g', location: 'London Bullion Market' })}
                                                className="text-emerald-900 text-xs font-bold hover:underline flex items-center gap-1"
                                            >
                                                <Receipt size={14} /> View Receipt
                                            </button>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <div className="mt-6 flex justify-end">
                            <button className="flex items-center gap-2 border border-slate-300 text-slate-700 px-4 py-2 rounded-lg font-medium hover:bg-slate-50 transition-colors text-sm">
                                Request Physical Delivery  <ArrowRight size={16} />
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <ReceiptModal
                isOpen={isReceiptModalOpen}
                receipt={selectedReceipt}
                onClose={() => setIsReceiptModalOpen(false)}
            />
        </div>
    );
}
