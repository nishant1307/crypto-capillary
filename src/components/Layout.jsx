import React from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
    LayoutDashboard,
    Wallet,
    ShieldCheck,
    Building2,
    Settings,
    LogOut,
    Menu,
    X
} from 'lucide-react';

const SidebarItem = ({ to, icon: Icon, label, end }) => (
    <NavLink
        to={to}
        end={end}
        className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${isActive
                ? 'bg-emerald-900 text-white shadow-lg shadow-emerald-900/20'
                : 'text-slate-600 hover:bg-slate-100 hover:text-emerald-900'
            }`
        }
    >
        <Icon size={20} />
        <span className="font-medium">{label}</span>
    </NavLink>
);

export default function Layout({ children, onLogout }) {
    const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);
    const [isProfileMenuOpen, setIsProfileMenuOpen] = React.useState(false);
    const location = useLocation();

    const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

    return (
        <div className="min-h-screen bg-slate-50 flex font-sans">
            {/* Mobile Sidebar Backdrop */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside
                className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-64 bg-white border-r border-slate-200 transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
                    }`}
            >
                <div className="p-6">
                    <div className="flex items-center gap-3 mb-8">
                        <img src="/logo.png" alt="Crypto Capillary Logo" className="w-10 h-10 rounded-full" />
                        <h1 className="text-xl font-bold text-emerald-900 font-serif">CryptoCapillary</h1>
                    </div>

                    <nav className="space-y-2">
                        <SidebarItem to="/dashboard" icon={LayoutDashboard} label="Dashboard" end />
                        <SidebarItem to="/dashboard/marketplace" icon={Building2} label="Marketplace" />
                        <SidebarItem to="/dashboard/my-assets" icon={Wallet} label="My Assets" />
                        <SidebarItem to="/dashboard/compliance" icon={ShieldCheck} label="Audit & Compliance" />
                        <SidebarItem to="/dashboard/banking" icon={Building2} label="Banking" />
                        <SidebarItem to="/dashboard/settings" icon={Settings} label="Settings" />
                    </nav>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-slate-200">
                    <button
                        onClick={onLogout}
                        className="flex items-center gap-3 px-4 py-3 w-full text-slate-600 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors"
                    >
                        <LogOut size={20} />
                        <span className="font-medium">Sign Out</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 min-w-0">
                <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between sticky top-0 z-30">
                    <button
                        onClick={toggleSidebar}
                        className="lg:hidden p-2 hover:bg-slate-100 rounded-lg"
                    >
                        <Menu size={24} />
                    </button>

                    <div className="ml-auto flex items-center gap-4 relative">
                        <button
                            onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                            className="flex items-center gap-4 hover:bg-slate-50 p-2 rounded-lg transition-colors text-left"
                        >
                            <div className="hidden sm:block">
                                <p className="text-sm font-semibold text-slate-900">Institutional User</p>
                                <p className="text-xs text-slate-500">Verified Account</p>
                            </div>
                            <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center border-2 border-slate-200">
                                <span className="text-slate-600 font-bold">IU</span>
                            </div>
                        </button>

                        {/* Profile Dropdown */}
                        {isProfileMenuOpen && (
                            <div className="absolute top-full right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-slate-100 py-2 z-50">
                                <div className="px-4 py-3 border-b border-slate-100 sm:hidden">
                                    <p className="text-sm font-semibold text-slate-900">Institutional User</p>
                                    <p className="text-xs text-slate-500">Verified Account</p>
                                </div>
                                <button
                                    onClick={onLogout}
                                    className="w-full text-left px-4 py-3 text-slate-600 hover:bg-red-50 hover:text-red-600 transition-colors flex items-center gap-2 text-sm font-medium"
                                >
                                    <LogOut size={16} />
                                    Sign Out
                                </button>
                            </div>
                        )}
                    </div>
                </header>

                <div className="p-6 max-w-7xl mx-auto">
                    {children}
                </div>
            </main>
        </div>
    );
}
