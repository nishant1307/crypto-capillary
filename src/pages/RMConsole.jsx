import React, { useState } from 'react';
import {
  ArrowLeft, Check, AlertCircle, TrendingUp, DollarSign, Shield, Users,
  ChevronDown, LayoutDashboard, Settings, LogOut, Search, MoreVertical,
  PieChart, Wallet, ChevronRight, X, Bell
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useNavigate } from 'react-router-dom';

// --- Types & Mocks ---
const MOCK_USERS = [
  { id: 'adil', name: 'Adil', portfolioValue: 422050, risk: 'Moderate', lastActive: '2 hours ago', status: 'Active' },
  { id: 'sarah', name: 'Sarah', portfolioValue: 1250000, risk: 'Aggressive', lastActive: '1 day ago', status: 'Active' },
  { id: 'mohammed', name: 'Mohammed', portfolioValue: 850000, risk: 'Conservative', lastActive: '5 hours ago', status: 'Review Needed' },
  { id: 'khalid', name: 'Khalid', portfolioValue: 2100000, risk: 'Moderate', lastActive: '3 days ago', status: 'Active' },
  { id: 'fatima', name: 'Fatima', portfolioValue: 675000, risk: 'Aggressive', lastActive: '12 mins ago', status: 'Active' }
];

const DEFAULT_CONFIG = {
  thesis: 'growth',
  timescale: '3y',
  actions: {
    rise_rise: 'buy',
    fall_fall: 'sell',
    rise_fall: 'buy',
    fall_rise: 'sell',
    equilibrium: 'hold'
  }
};

// --- Sub-Components ---

const StatCard = ({ title, value, subtext, trend, icon: Icon }) => (
  <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm relative overflow-hidden">
    <div className="flex justify-between items-start mb-4">
      <div>
        <p className="text-slate-500 text-sm font-medium mb-1">{title}</p>
        <h3 className="text-2xl font-bold text-slate-900">{value}</h3>
      </div>
      <div className="p-3 bg-emerald-50 rounded-lg text-emerald-900">
        <Icon size={20} />
      </div>
    </div>
    {subtext && <p className="text-sm text-slate-400">{subtext}</p>}
    {trend && (
      <div className="absolute bottom-6 right-6 flex items-center gap-1 text-emerald-600 text-sm font-bold bg-emerald-50 px-2 py-1 rounded">
        <TrendingUp size={14} /> {trend}
      </div>
    )}
  </div>
);

const CHART_DATA = [
  { name: 'Jan', btc: 65, gold: 40 },
  { name: 'Feb', btc: 59, gold: 42 },
  { name: 'Mar', btc: 80, gold: 41 },
  { name: 'Apr', btc: 81, gold: 44 },
  { name: 'May', btc: 56, gold: 46 },
  { name: 'Jun', btc: 55, gold: 48 },
  { name: 'Jul', btc: 40, gold: 45 },
];

const MarketSentimentChart = () => (
  <ResponsiveContainer width="100%" height="100%">
    <LineChart data={CHART_DATA}>
      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} dy={10} />
      <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} />
      <Tooltip
        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
      />
      <Line type="monotone" dataKey="btc" stroke="#10B981" strokeWidth={3} dot={{ strokeWidth: 2, r: 4 }} activeDot={{ r: 6 }} name="BTC Sentiment" />
      <Line type="monotone" dataKey="gold" stroke="#EAB308" strokeWidth={3} dot={{ strokeWidth: 2, r: 4 }} activeDot={{ r: 6 }} name="Gold Sentiment" />
    </LineChart>
  </ResponsiveContainer>
);

const AlertModal = ({ alert, onClose }) => {
  if (!alert) return null;
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in duration-300">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-red-50">
          <h3 className="tex-lg font-bold text-red-900 flex items-center gap-2">
            <AlertCircle className="text-red-600" /> Alert Details
          </h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
            <X size={20} />
          </button>
        </div>
        <div className="p-6 space-y-4">
          <div>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Alert Type</p>
            <p className="font-bold text-slate-900 text-lg">{alert.title}</p>
          </div>
          <div>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Severity</p>
            <span className="inline-flex items-center gap-1 bg-red-100 text-red-800 px-3 py-1 rounded-full text-xs font-bold">High Priority</span>
          </div>
          <div>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Analysis</p>
            <p className="text-slate-600 text-sm leading-relaxed">
              Bitcoin volatility has exceeded the 30-day moving average by 15% in the last 4 hours.
              This triggers a potential rebalancing event for portfolios with &gt;40% crypto exposure.
            </p>
          </div>

          <div className="pt-4 border-t border-slate-100 grid grid-cols-2 gap-3">
            <button onClick={onClose} className="px-4 py-2 border border-slate-200 rounded-lg text-slate-600 font-medium hover:bg-slate-50">Dismiss</button>
            <button className="px-4 py-2 bg-emerald-900 text-white rounded-lg font-medium hover:bg-emerald-800">Review Portfolios</button>
          </div>
        </div>
      </div>
    </div>
  )
}

const SettingsView = () => (
  <div className="animate-in fade-in duration-500 max-w-4xl mx-auto">
    <h2 className="text-2xl font-bold text-slate-900 font-serif mb-6">Platform Settings</h2>

    <div className="bg-white rounded-xl border border-slate-200 shadow-sm divide-y divide-slate-100">
      {/* Profile Section */}
      <div className="p-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-800 font-bold text-xl">
            NC
          </div>
          <div>
            <h3 className="font-bold text-slate-900">ABC Capital RM</h3>
            <p className="text-sm text-slate-500">rm.admin@abccapital.ae</p>
          </div>
        </div>
        <button className="text-emerald-900 font-medium text-sm hover:underline">Edit Profile</button>
      </div>

      {/* Notifications */}
      <div className="p-6">
        <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
          <Bell size={18} className="text-slate-400" /> Notification Preferences
        </h3>
        <div className="space-y-3">
          {['Market Volatility Alerts', 'Client Portfolio Updates', 'Compliance Reminders'].map(item => (
            <label key={item} className="flex items-center gap-3 cursor-pointer group">
              <div className="w-5 h-5 rounded border border-slate-300 flex items-center justify-center group-hover:border-emerald-500 bg-emerald-600 text-white">
                <Check size={14} />
              </div>
              <span className="text-slate-700">{item}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Defaults */}
      <div className="p-6">
        <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
          <Shield size={18} className="text-slate-400" /> Risk Defaults
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Default Thesis</label>
            <select className="w-full border border-slate-200 rounded-lg p-2 text-sm">
              <option>Growth in BTC</option>
              <option>Valuation Increase</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Max LTV</label>
            <select className="w-full border border-slate-200 rounded-lg p-2 text-sm">
              <option>65% (Standard)</option>
              <option>50% (Conservative)</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  </div>
)

const RMDashboard = () => {
  const [selectedAlert, setSelectedAlert] = useState(null);

  return (
    <div className="space-y-8 animate-in fade-in duration-500 relative">
      <AlertModal alert={selectedAlert} onClose={() => setSelectedAlert(null)} />

      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 font-serif">Dashboard Overview</h2>
          <p className="text-slate-500">Welcome back. Here's what's happening with your clients.</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50">Last 24 Hours</button>
          <button className="px-4 py-2 text-sm font-medium text-white bg-emerald-900 rounded-lg shadow-sm hover:bg-emerald-800">Generate Report</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Assets Managed"
          value="5.3M AED"
          subtext="Across 12 Active Clients"
          trend="+12.5%"
          icon={DollarSign}
        />
        <StatCard
          title="Active Portfolios"
          value="12"
          subtext="2 Pending Review"
          icon={PieChart}
        />
        <StatCard
          title="Avg. Client Return"
          value="18.2%"
          subtext="YTD Performance"
          trend="+4.1%"
          icon={TrendingUp}
        />
        <StatCard
          title="Compliance Score"
          value={<div className="flex items-center gap-2"><div className="w-4 h-4 rounded-full bg-green-500 shadow-[0_0_8px_#22c55e]"></div><span className="text-lg">Good</span></div>}
          subtext="Shariah Adherence"
          icon={Shield}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm p-6">
          <h3 className="font-bold text-lg text-slate-900 mb-6 font-serif">Market Sentiment Analysis</h3>
          <div className="h-64">
            <MarketSentimentChart />
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
          <h3 className="font-bold text-lg text-slate-900 mb-6 font-serif">Recent Alerts</h3>
          <div className="space-y-4">
            {[1, 2, 3].map((_, i) => (
              <div
                key={i}
                onClick={() => setSelectedAlert({ id: i, title: 'Bitcoin Volatility Spike' })}
                className="flex gap-4 p-3 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer group"
              >
                <div className="w-2 h-2 mt-2 rounded-full bg-red-500 shrink-0 group-hover:scale-125 transition-transform"></div>
                <div>
                  <p className="text-sm font-semibold text-slate-900 group-hover:text-emerald-900 transition-colors">Bitcoin Volatility Spike</p>
                  <p className="text-xs text-slate-500">2 hours ago • Requires Action</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const ClientList = ({ users, onConfigure }) => (
  <div className="animate-in fade-in duration-500">
    <div className="flex justify-between items-center mb-8">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 font-serif">Client Management</h2>
        <p className="text-slate-500">Manage portfolios and investment strategies.</p>
      </div>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
        <input
          type="text"
          placeholder="Search clients..."
          className="pl-10 pr-4 py-2 border border-slate-200 rounded-lg w-64 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
        />
      </div>
    </div>

    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      <table className="w-full text-left">
        <thead className="bg-slate-50 border-b border-slate-200">
          <tr>
            <th className="py-4 px-6 font-semibold text-slate-600 text-sm">Client Name</th>
            <th className="py-4 px-6 font-semibold text-slate-600 text-sm">Portfolio Value</th>
            <th className="py-4 px-6 font-semibold text-slate-600 text-sm">Risk Profile</th>
            <th className="py-4 px-6 font-semibold text-slate-600 text-sm">Status</th>
            <th className="py-4 px-6 font-semibold text-slate-600 text-sm text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {users.map(user => (
            <tr key={user.id} className="hover:bg-slate-50/80 transition-colors group">
              <td className="py-4 px-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-800 font-bold text-sm">
                    {user.name[0]}
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">{user.name}</p>
                    <p className="text-xs text-slate-500">{user.lastActive}</p>
                  </div>
                </div>
              </td>
              <td className="py-4 px-6 font-mono font-medium text-slate-900">
                {user.portfolioValue.toLocaleString()} AED
              </td>
              <td className="py-4 px-6">
                <span className={`inline-block px-2 py-1 text-xs font-bold rounded-full ${user.risk === 'Aggressive' ? 'bg-orange-100 text-orange-700' :
                  user.risk === 'Conservative' ? 'bg-blue-100 text-blue-700' :
                    'bg-purple-100 text-purple-700'
                  }`}>
                  {user.risk}
                </span>
              </td>
              <td className="py-4 px-6">
                <span className={`inline-flex items-center gap-1.5 px-2 py-1 text-xs font-bold rounded-full ${user.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                  }`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${user.status === 'Active' ? 'bg-green-500' : 'bg-yellow-500'}`}></span>
                  {user.status}
                </span>
              </td>
              <td className="py-4 px-6 text-right">
                <button
                  onClick={() => onConfigure(user)}
                  className="text-emerald-900 font-medium text-sm hover:underline flex items-center gap-1 ml-auto group-hover:bg-white px-3 py-1.5 rounded-lg border border-transparent group-hover:border-slate-200 transition-all"
                >
                  Configure Personalisation
                  <ChevronRight size={16} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const ClientConfig = ({ user, config, onUpdateConfig, onUpdateAction, onBack }) => {
  if (!user) return null;

  return (
    <div className="animate-in slide-in-from-right-10 duration-500">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-slate-500 hover:text-emerald-900 transition-colors mb-6 font-medium"
      >
        <ArrowLeft size={18} />
        Back to Client List
      </button>

      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-emerald-900 text-white flex items-center justify-center text-xl font-bold font-serif">
            {user.name[0]}
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-900 font-serif">Configuring {user.name}</h1>
            <div className="flex items-center gap-3 text-sm text-slate-500 mt-1">
              <span>ID: #{user.id.toUpperCase()}</span>
              <span>•</span>
              <span>{user.portfolioValue.toLocaleString()} AED</span>
              <span>•</span>
              <span className="text-emerald-600 font-medium">{user.risk} Profile</span>
            </div>
          </div>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50">Reset Defaults</button>
          <button className="px-6 py-2 bg-emerald-900 text-white rounded-lg shadow-lg hover:bg-emerald-800 flex items-center gap-2">
            <Check size={18} />
            Save Configuration
          </button>
        </div>
      </div>

      <div className="space-y-8">
        {/* 1. Investment Thesis Selection */}
        <section className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
          <h2 className="text-xl font-bold font-serif mb-6 flex items-center gap-2">
            <TrendingUp className="text-emerald-600" size={24} />
            1. Investment Thesis
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              onClick={() => onUpdateConfig('thesis', 'growth')}
              className={`p-6 rounded-xl border-2 text-left transition-all relative overflow-hidden ${config.thesis === 'growth'
                ? 'border-emerald-600 bg-emerald-50'
                : 'border-slate-100 hover:border-emerald-200'
                }`}
            >
              <div className="relative z-10">
                <span className="block font-bold text-lg mb-2">Growth in BTC</span>
                <span className="text-sm text-slate-500">Prioritize accumulation of Bitcoin assets and crypto-exposure.</span>
              </div>
              {config.thesis === 'growth' && (
                <div className="absolute top-4 right-4 text-emerald-600"><Check size={24} /></div>
              )}
            </button>

            <button
              onClick={() => onUpdateConfig('thesis', 'valuation')}
              className={`p-6 rounded-xl border-2 text-left transition-all relative overflow-hidden ${config.thesis === 'valuation'
                ? 'border-emerald-600 bg-emerald-50'
                : 'border-slate-100 hover:border-emerald-200'
                }`}
            >
              <div className="relative z-10">
                <span className="block font-bold text-lg mb-2">Valuation Increase</span>
                <span className="text-sm text-slate-500">Focus on fiat-denominated portfolio value and stable returns.</span>
              </div>
              {config.thesis === 'valuation' && (
                <div className="absolute top-4 right-4 text-emerald-600"><Check size={24} /></div>
              )}
            </button>
          </div>
        </section>

        {/* 2. Strategy Parameters */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
            <h3 className="font-bold text-lg mb-4">Investment Timescale</h3>
            <div className="flex gap-2 bg-slate-100 p-1 rounded-lg mb-4">
              {[
                { label: '1 Yr', value: '1y' },
                { label: '3 Yrs', value: '3y' },
                { label: '5 Yrs', value: '5y' },
                { label: '10 Yrs', value: '10y' }
              ].map((t) => (
                <button
                  key={t.value}
                  onClick={() => onUpdateConfig('timescale', t.value)}
                  className={`flex-1 py-2 rounded-md text-sm font-bold transition-all ${config.timescale === t.value
                    ? 'bg-white shadow-sm text-emerald-900 border border-slate-200/50'
                    : 'text-slate-500 hover:text-slate-700'
                    }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <div className="bg-slate-50 rounded-lg p-3 border border-slate-100">
              <p className="text-xs text-slate-500 leading-relaxed font-medium">
                {config.timescale === '1y' && 'Short-term tactical allocation focused on immediate market opportunities and high liquidity.'}
                {config.timescale === '3y' && 'Strategic alignment with Bitcoin halving cycles aiming for optimal cycle-peak exit.'}
                {config.timescale === '5y' && 'Long-term growth thesis anticipating significant institutional adoption.'}
                {config.timescale === '10y' && 'Generational wealth preservation strategy focused on maximum capture.'}
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex items-center justify-between">
            <div>
              <h3 className="font-bold text-lg mb-1 flex items-center gap-2">
                Golden Rule
                <span className="bg-gold-100 text-gold-700 text-xs px-2 py-0.5 rounded-full border border-gold-200">Required</span>
              </h3>
              <p className="text-sm text-slate-500">Minimum threshold adherence</p>
            </div>
            <div className="text-right">
              <span className="text-3xl font-bold text-emerald-900">15%</span>
              <p className="text-xs text-slate-400">Fixed Threshold</p>
            </div>
          </div>
        </section>

        {/* 3. Action Scenario Grid */}
        <section className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
          <h2 className="text-xl font-bold font-serif mb-6 flex items-center gap-2">
            <AlertCircle className="text-emerald-600" size={24} />
            2. Action Scenario Grid
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100">
                  <th className="py-4 px-4 font-bold text-slate-500 text-sm uppercase tracking-wider">Market Conditions</th>
                  <th className="py-4 px-4 font-bold text-slate-500 text-sm uppercase tracking-wider">Analysis</th>
                  <th className="py-4 px-4 font-bold text-slate-500 text-sm uppercase tracking-wider w-48">RM Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {/* Scenario 1 */}
                <tr className="hover:bg-slate-50">
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1 text-emerald-600 font-bold bg-emerald-50 px-2 py-1 rounded"><TrendingUp size={16} /> BTC Rise</span>
                      <span className="text-slate-300">&</span>
                      <span className="flex items-center gap-1 text-emerald-600 font-bold bg-emerald-50 px-2 py-1 rounded"><TrendingUp size={16} /> Gold Rise</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-sm text-slate-600">Strong market sentiment. Both assets appreciating.</td>
                  <td className="py-4 px-4">
                    <select
                      value={config.actions.rise_rise}
                      onChange={(e) => onUpdateAction('rise_rise', e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white font-medium focus:ring-2 focus:ring-emerald-500 outline-none"
                    >
                      <option value="buy">Aggressive Buy</option>
                      <option value="sell">Take Profit</option>
                      <option value="hold">Hold</option>
                    </select>
                  </td>
                </tr>

                {/* Scenario 2 */}
                <tr className="hover:bg-slate-50">
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1 text-red-600 font-bold bg-red-50 px-2 py-1 rounded"><TrendingUp size={16} className="rotate-180" /> BTC Falls</span>
                      <span className="text-slate-300">&</span>
                      <span className="flex items-center gap-1 text-red-600 font-bold bg-red-50 px-2 py-1 rounded"><TrendingUp size={16} className="rotate-180" /> Gold Falls</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-sm text-slate-600">Market downturn. Risk off environment.</td>
                  <td className="py-4 px-4">
                    <select
                      value={config.actions.fall_fall}
                      onChange={(e) => onUpdateAction('fall_fall', e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white font-medium focus:ring-2 focus:ring-emerald-500 outline-none"
                    >
                      <option value="buy">Buy the Dip</option>
                      <option value="sell">Stop Loss</option>
                      <option value="hold">Hold</option>
                    </select>
                  </td>
                </tr>

                {/* Scenario 3 */}
                <tr className="hover:bg-slate-50">
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1 text-emerald-600 font-bold bg-emerald-50 px-2 py-1 rounded"><TrendingUp size={16} /> BTC Rise</span>
                      <span className="text-slate-300">&</span>
                      <span className="flex items-center gap-1 text-red-600 font-bold bg-red-50 px-2 py-1 rounded"><TrendingUp size={16} className="rotate-180" /> Gold Falls</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-sm text-slate-600">Crypto outperforms safe haven. Risk on.</td>
                  <td className="py-4 px-4">
                    <select
                      value={config.actions.rise_fall}
                      onChange={(e) => onUpdateAction('rise_fall', e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white font-medium focus:ring-2 focus:ring-emerald-500 outline-none"
                    >
                      <option value="buy">Rebalance to Gold</option>
                      <option value="sell">Sell BTC</option>
                      <option value="hold">Hold</option>
                    </select>
                  </td>
                </tr>

                {/* Scenario 4 */}
                <tr className="hover:bg-slate-50">
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1 text-red-600 font-bold bg-red-50 px-2 py-1 rounded"><TrendingUp size={16} className="rotate-180" /> BTC Falls</span>
                      <span className="text-slate-300">&</span>
                      <span className="flex items-center gap-1 text-emerald-600 font-bold bg-emerald-50 px-2 py-1 rounded"><TrendingUp size={16} /> Gold Rise</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-sm text-slate-600">Flight to safety. Crypto weakness.</td>
                  <td className="py-4 px-4">
                    <select
                      value={config.actions.fall_rise}
                      onChange={(e) => onUpdateAction('fall_rise', e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white font-medium focus:ring-2 focus:ring-emerald-500 outline-none"
                    >
                      <option value="buy">Accumulate BTC</option>
                      <option value="sell">Take Gold Profit</option>
                      <option value="hold">Hold</option>
                    </select>
                  </td>
                </tr>

                {/* Equilibrium */}
                <tr className="bg-slate-50/50">
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1 text-slate-500 font-bold bg-slate-100 px-2 py-1 rounded">Equilibrium</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-sm text-slate-600">Markets stable or lateral movement.</td>
                  <td className="py-4 px-4">
                    <div className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-slate-100 text-slate-500 font-medium cursor-not-allowed">
                      No Action
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 4. Collateral Visualization */}
        <section className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 text-white shadow-lg overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            <div className="col-span-2">
              <h2 className="text-2xl font-bold font-serif mb-2 flex items-center gap-2">
                <Shield className="text-gold-500" />
                Collateral Utility
              </h2>
              <p className="text-slate-300 mb-6">
                This portfolio uses the <strong className="text-white">Gold Anchor</strong> (15% Min) to provide a stable collateral base, allowing the investor to leverage against the <strong className="text-white">Bitcoin Growth</strong> component without liquidating assets.
              </p>

              <div className="flex gap-8">
                <div>
                  <p className="text-slate-400 text-sm mb-1">Max LTV Ratio</p>
                  <p className="text-2xl font-bold text-emerald-400">65%</p>
                </div>
                <div>
                  <p className="text-slate-400 text-sm mb-1">Available Credit</p>
                  <p className="text-2xl font-bold text-white">
                    {(user.portfolioValue * 0.65).toLocaleString()} AED
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white/5 rounded-xl p-4 border border-white/10 backdrop-blur-sm">
              <h4 className="font-bold text-sm mb-4 text-slate-300">Collateral Composition</h4>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span>Gold Backing</span>
                  <span className="font-bold text-gold-500">100% Stable</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-gold-500 w-full"></div>
                </div>

                <div className="flex justify-between text-sm mt-2">
                  <span>BTC Backing</span>
                  <span className="font-bold text-emerald-400">50% Recognized</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 w-1/2"></div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

// --- Main Layout ---

export default function RMConsole({ onLogout }) {
  const [activeView, setActiveView] = useState('dashboard'); // dashboard | clients | config
  const [selectedUser, setSelectedUser] = useState(null);

  // Store configs per user
  const [userConfigs, setUserConfigs] = useState({
    adil: { ...DEFAULT_CONFIG },
    sarah: { ...DEFAULT_CONFIG, thesis: 'valuation' },
    mohammed: { ...DEFAULT_CONFIG, timescale: '5y' },
    khalid: { ...DEFAULT_CONFIG },
    fatima: { ...DEFAULT_CONFIG, thesis: 'valuation' }
  });

  const handleConfigureUser = (user) => {
    setSelectedUser(user);
    setActiveView('config');
  };

  const updateConfig = (key, value) => {
    if (!selectedUser) return;
    setUserConfigs(prev => ({
      ...prev,
      [selectedUser.id]: {
        ...prev[selectedUser.id],
        [key]: value
      }
    }));
  };

  const updateAction = (scenario, action) => {
    if (!selectedUser) return;
    setUserConfigs(prev => ({
      ...prev,
      [selectedUser.id]: {
        ...prev[selectedUser.id],
        actions: {
          ...prev[selectedUser.id].actions,
          [scenario]: action
        }
      }
    }));
  };

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans text-slate-900">

      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col fixed inset-y-0 z-50">
        <div className="p-6 border-b border-slate-800 flex items-center gap-3">
          <div className="w-8 h-8 bg-gold-500 rounded-lg flex items-center justify-center text-slate-900 font-bold font-serif shadow-lg shadow-gold-500/20">
            ABC
          </div>
          <div>
            <h1 className="font-bold text-white font-serif tracking-wide">ABC CAPITAL</h1>
            <p className="text-[10px] uppercase tracking-widest text-slate-500">Wealth Management</p>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2 mt-4">
          <button
            onClick={() => setActiveView('dashboard')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeView === 'dashboard' ? 'bg-emerald-900 text-white shadow-lg' : 'hover:bg-slate-800'}`}
          >
            <LayoutDashboard size={20} />
            <span className="font-medium">Dashboard</span>
          </button>

          <button
            onClick={() => setActiveView('clients')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeView === 'clients' || activeView === 'config' ? 'bg-emerald-900 text-white shadow-lg' : 'hover:bg-slate-800'}`}
          >
            <Users size={20} />
            <span className="font-medium">Clients</span>
          </button>

          <button
            onClick={() => setActiveView('settings')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeView === 'settings' ? 'bg-emerald-900 text-white shadow-lg' : 'hover:bg-slate-800'}`}
          >
            <Settings size={20} />
            <span className="font-medium">Settings</span>
          </button>
        </nav>

        <div className="p-4 border-t border-slate-800">
          <button onClick={onLogout} className="flex items-center gap-3 px-4 py-3 text-red-400 hover:text-red-300 hover:bg-red-400/10 rounded-xl transition-all w-full">
            <LogOut size={20} />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 ml-64 p-8">
        {activeView === 'dashboard' && <RMDashboard />}
        {activeView === 'settings' && <SettingsView />}
        {activeView === 'clients' && <ClientList users={MOCK_USERS} onConfigure={handleConfigureUser} />}
        {activeView === 'config' && selectedUser && (
          <ClientConfig
            user={selectedUser}
            config={userConfigs[selectedUser.id] || DEFAULT_CONFIG}
            onUpdateConfig={updateConfig}
            onUpdateAction={updateAction}
            onBack={() => setActiveView('clients')}
          />
        )}
      </main>

    </div>
  );
}
