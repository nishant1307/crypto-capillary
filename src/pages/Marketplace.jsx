import React, { useState } from 'react';
import { Building, ArrowRight, Wallet, ShieldCheck, CheckCircle, Lock } from 'lucide-react';

const ProjectCard = ({ title, location, aum, available, image, onInvest }) => (
    <div className="bg-white p-4 rounded-xl border border-slate-200 hover:shadow-md transition-all cursor-pointer group flex flex-col h-full">
        <div className="h-48 bg-slate-100 rounded-lg mb-4 overflow-hidden relative">
            <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-3">
                <span className="text-white font-bold text-sm bg-black/30 px-2 py-1 rounded backdrop-blur-sm">{location}</span>
            </div>
        </div>
        <h4 className="font-bold text-slate-900 mb-1 text-lg">{title}</h4>
        <div className="flex justify-between items-center text-sm text-slate-500 mb-4">
            <span>Est. AUM</span>
            <span className="text-emerald-600 font-bold">{aum}</span>
        </div>
        <div className="mt-auto space-y-2">
            <button className="w-full py-2 rounded-lg border border-emerald-900 text-emerald-900 font-medium text-sm group-hover:bg-emerald-50 transition-colors">
                View Details
            </button>
            <button
                onClick={onInvest}
                className="w-full py-2 rounded-lg bg-emerald-900 text-white font-medium text-sm hover:bg-emerald-800 transition-colors shadow-sm"
            >
                Collateralised Invest
            </button>
        </div>
    </div>
);

const InvestmentModal = ({ isOpen, onClose, project }) => {
    if (!isOpen) return null;
    const [step, setStep] = useState(1);

    // Mock steps for the flow
    const nextStep = () => setStep(s => s + 1);

    return (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl relative">
                <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                </button>

                <div className="p-8">
                    <h2 className="text-2xl font-bold font-serif mb-2">Collateralised Investment</h2>
                    <p className="text-slate-500 mb-8">Invest in {project?.title} using your CCJ Tokens</p>

                    {/* Step Flow */}
                    <div className="flex items-center gap-4 mb-8">
                        {[1, 2, 3, 4].map(i => (
                            <React.Fragment key={i}>
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${step === i ? 'bg-emerald-900 text-white' :
                                    step > i ? 'bg-emerald-100 text-emerald-900' : 'bg-slate-100 text-slate-400'
                                    }`}>
                                    {step > i ? <CheckCircle size={16} /> : i}
                                </div>
                                {i < 4 && <div className={`flex-1 h-0.5 ${step > i ? 'bg-emerald-200' : 'bg-slate-100'}`} />}
                            </React.Fragment>
                        ))}
                    </div>

                    {step === 1 && (
                        <div className="space-y-6">
                            <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                                <h3 className="font-bold flex items-center gap-2 mb-4">
                                    <Wallet className="text-emerald-900" size={20} />
                                    Submit CCJ Token
                                </h3>
                                <p className="text-sm text-slate-600 mb-4">Select the amount of CCJ Tokens you want to leverage as collateral for this investment.</p>
                                <div className="flex gap-4">
                                    <input type="number" placeholder="Amount" className="flex-1 p-3 border border-slate-200 rounded-lg" />
                                    <div className="bg-slate-200 px-4 py-3 rounded-lg font-bold text-slate-600">CCJ</div>
                                </div>
                            </div>
                            <button onClick={nextStep} className="w-full bg-emerald-900 text-white py-4 rounded-xl font-bold hover:bg-emerald-800 transition-all">Submit Token</button>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="space-y-6">
                            <div className="text-center py-8">
                                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                                    <Building className="text-blue-600" size={32} />
                                </div>
                                <h3 className="text-xl font-bold mb-2">Sharing with Financial Institution</h3>
                                <p className="text-slate-500 max-w-sm mx-auto">Your token details are being shared with our partner Financial Institution for valuation.</p>
                            </div>
                            <button onClick={nextStep} className="w-full bg-emerald-900 text-white py-4 rounded-xl font-bold hover:bg-emerald-800 transition-all">Proceed to Valuation</button>
                        </div>
                    )}

                    {step === 3 && (
                        <div className="space-y-6">
                            <div className="bg-emerald-50 p-6 rounded-xl border border-emerald-100">
                                <h3 className="font-bold text-emerald-900 mb-2">Valuation Complete</h3>
                                <div className="flex justify-between items-end border-b border-emerald-200 pb-4 mb-4">
                                    <span className="text-slate-600">Token Value Set</span>
                                    <span className="text-3xl font-bold text-emerald-900">450,000 AED</span>
                                </div>
                                <p className="text-sm text-emerald-800">Review the exchange rate and confirm the ownership transfer.</p>
                            </div>
                            <button onClick={nextStep} className="w-full bg-emerald-900 text-white py-4 rounded-xl font-bold hover:bg-emerald-800 transition-all">Exchange for Ownership</button>
                        </div>
                    )}

                    {step === 4 && (
                        <div className="space-y-6 text-center">
                            <div className="bg-slate-900 p-8 rounded-xl text-left font-mono relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-4 opacity-75">
                                    <ShieldCheck className="text-emerald-400" size={24} />
                                </div>
                                <h4 className="text-emerald-400 font-bold mb-4">Blockchain Verification</h4>
                                <div className="space-y-2 text-xs text-slate-400">
                                    <p>TX: 0x7f...3a9c</p>
                                    <p>BLOCK: 18492048</p>
                                    <p>STATUS: <span className="text-emerald-400 font-bold">CONFIRMED</span></p>
                                    <p>OWNER: <span className="text-white">0xYour...Wallet</span></p>
                                </div>
                                <div className="mt-6 pt-6 border-t border-slate-800">
                                    <p className="text-white text-lg font-bold">Ownership Token Minted</p>
                                    <p className="text-sm text-slate-500">The project ownership has been transferred to your wallet.</p>
                                </div>
                            </div>
                            <button onClick={onClose} className="w-full bg-emerald-900 text-white py-4 rounded-xl font-bold hover:bg-emerald-800 transition-all">Close</button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default function Marketplace() {
    const [selectedProject, setSelectedProject] = useState(null);

    const projects = [
        { title: "Yas Island Waterfront", location: "Abu Dhabi", aum: "12% APY", image: "/yas-island.png" },
        { title: "Dubai Creek Harbour", location: "Dubai", aum: "14.5% APY", image: "/dubai-creek.png" },
        { title: "Saadiyat Cultural Dist.", location: "Abu Dhabi", aum: "11% APY", image: "/saadiyat.png" },
        { title: "Palm Jebel Ali Villas", location: "Dubai", aum: "13.2% APY", image: "/palm-jebel-ali.png" }
    ];

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 font-serif">Marketplace</h1>
                    <p className="text-slate-500">Discover and invest in premium developer projects</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((p, i) => (
                    <ProjectCard
                        key={i}
                        {...p}
                        onInvest={() => setSelectedProject(p)}
                    />
                ))}
            </div>

            <InvestmentModal
                isOpen={!!selectedProject}
                onClose={() => setSelectedProject(null)}
                project={selectedProject}
            />
        </div>
    );
}
