import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-emerald-950 text-slate-400 py-12 text-sm">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-8">
                    <div className="font-serif font-bold text-white text-lg">Crypto<span className="text-gold-500">Capillary</span></div>
                    <div className="flex gap-8">
                        <a href="#" className="hover:text-white">Privacy Policy</a>
                        <a href="#" className="hover:text-white">Terms of Service</a>
                        <a href="#" className="hover:text-white flex items-center gap-1">Fatwa Certificate <span className="text-xs border border-slate-600 px-1 rounded">PDF</span></a>
                    </div>
                </div>
                <div className="border-t border-white/10 pt-8 text-center md:text-left">
                    <p className="mb-2">CryptoCapillary is a technology platform. Bitcoin is a volatile asset.</p>
                    <p>Gold backing provides compliance, not capital protection against market loss. Past performance is not indicative of future results.</p>
                    <p className="mt-8 text-xs text-slate-600">© 2025 CryptoCapillary. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
