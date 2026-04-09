import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { Shield, FileCheck, Download, AlertTriangle } from 'lucide-react';

const gaugeData = [
    { name: 'Risk', value: 15, color: '#ef4444' }, // Red zone < 15%
    { name: 'Safe', value: 5, color: '#10b981' },  // Green zone 15-20%
    { name: 'Over', value: 80, color: '#3b82f6' },  // Blue zone > 20%
];

// Custom pointer for the gauge
const RADIAN = Math.PI / 180;
const cx = 150;
const cy = 150; // Center of the half circle
const iR = 80;
const oR = 120;
const value = 15.2; // Current value relative to the 100 scale of the gauge slices? 
// No, the slices sum to 100. 
// 0-15 is Red. 15-20 is Green. 20-100 is Blue. 
// So 15.2 falls just inside the Green zone.
// The angle needs to be calculated based on the total 180 degrees.
// Total value range is 0-100 (conceptually, though the chart data sums to 100).
// 15.2 / 100 * 180 = 27.36 degrees from the start (which is 180 degrees in Recharts Pie)

const needle = (value, data, cx, cy, iR, oR, color) => {
    let total = 0;
    data.forEach((v) => {
        total += v.value;
    });

    const ang = 180.0 * (1 - value / total);
    const length = (iR + 2 * oR) / 3;
    const sin = Math.sin(-RADIAN * ang);
    const cos = Math.cos(-RADIAN * ang);
    const r = 5;
    const x0 = cx + 5;
    const y0 = cy + 5;
    const xba = x0 + r * sin;
    const yba = y0 - r * cos;
    const xbb = x0 - r * sin;
    const ybb = y0 + r * cos;
    const xp = x0 + length * cos;
    const yp = y0 + length * sin;

    return [
        <circle key="needle-center" cx={x0} cy={y0} r={r} fill={color} stroke="none" />,
        <path key="needle-path" d={`M${xba} ${yba}L${xbb} ${ybb} L${xp} ${yp} L${xba} ${yba}`} stroke="none" fill={color} />,
    ];
};

export default function Compliance() {
    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900 font-serif">Audit & Compliance Center</h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Compliance Gauge */}
                <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 flex flex-col items-center">
                    <div className="flex items-center gap-3 mb-6 w-full">
                        <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center text-emerald-700">
                            <Shield size={20} />
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 font-serif">Gold / BTC Backing Ratio</h3>
                    </div>

                    <div className="relative w-full max-w-[300px] h-[160px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    dataKey="value"
                                    startAngle={180}
                                    endAngle={0}
                                    data={gaugeData}
                                    cx="50%"
                                    cy="100%"
                                    innerRadius={80}
                                    outerRadius={120}
                                    stroke="none"
                                >
                                    {gaugeData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                {needle(value, gaugeData, 150, 140, iR, oR, '#0f172a')}
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-8 text-center">
                            <p className="text-3xl font-bold text-slate-900">{value}%</p>
                            <p className="text-xs text-slate-500 font-medium uppercase tracking-wide">Current Ratio</p>
                        </div>
                    </div>

                    <div className="mt-12 w-full grid grid-cols-3 gap-2 text-center text-xs text-slate-500 font-medium">
                        <div className="border-t-4 border-red-500 pt-2">Critical Risk<br />&lt; 15%</div>
                        <div className="border-t-4 border-emerald-500 pt-2">Compliant<br />15% - 20%</div>
                        <div className="border-t-4 border-blue-500 pt-2">Over-Collateralized<br />&gt; 20%</div>
                    </div>
                </div>

                {/* Certificate Generator */}
                <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 flex flex-col">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 bg-gold-400/10 rounded-lg flex items-center justify-center text-gold-600">
                            <FileCheck size={20} />
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 font-serif">Compliance Certification</h3>
                    </div>

                    <div className="flex-1 bg-slate-50 border border-slate-200 rounded-xl p-6 flex items-center gap-4 mb-6">
                        <div className="bg-white p-4 rounded shadow-sm border border-slate-100">
                            <div className="w-12 h-16 border-2 border-slate-200 border-dashed rounded flex items-center justify-center text-slate-300">
                                <FileCheck size={24} />
                            </div>
                        </div>
                        <div>
                            <h4 className="font-bold text-slate-900">Shariah Compliance Certificate 2025</h4>
                            <p className="text-sm text-slate-500 mt-1">Official proof of tangible asset backing and debt-to-asset ratio adherence for the tax year 2025.</p>
                        </div>
                    </div>

                    <button className="w-full bg-slate-900 text-white px-6 py-3 rounded-lg font-medium hover:bg-slate-800 transition-colors flex items-center justify-center gap-2">
                        <Download size={20} />
                        Download PDF
                    </button>
                </div>
            </div>

            {/* Rebalance Settings */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100">
                <h3 className="text-lg font-bold text-slate-900 font-serif mb-6">Automated Governance</h3>

                <div className="space-y-6">
                    <div className="flex items-center justify-between py-4 border-b border-slate-100">
                        <div className="flex items-start gap-3">
                            <div className="bg-emerald-100 p-2 rounded text-emerald-700 mt-1">
                                <Shield size={18} />
                            </div>
                            <div>
                                <p className="font-semibold text-slate-900">Auto-Rebalance</p>
                                <p className="text-sm text-slate-500">Automatically purchase/sell assets to maintain &gt;15% Gold ratio.</p>
                            </div>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" defaultChecked className="sr-only peer" />
                            <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-emerald-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
                        </label>
                    </div>

                    <div className="flex items-center justify-between py-4">
                        <div className="flex items-start gap-3">
                            <div className="bg-amber-100 p-2 rounded text-amber-600 mt-1">
                                <AlertTriangle size={18} />
                            </div>
                            <div>
                                <p className="font-semibold text-slate-900">Rebalance Notifications</p>
                                <p className="text-sm text-slate-500">Notify me before any automated trade execution.</p>
                            </div>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" defaultChecked className="sr-only peer" />
                            <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-emerald-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
                        </label>
                    </div>
                </div>
            </div>
        </div>
    );
}
