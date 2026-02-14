import { Link } from 'react-router-dom';
import { Mail, Menu, X } from 'lucide-react';
import { useState } from 'react';

const Navbar = ({ user, logout }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed top-0 inset-x-0 z-50 h-16 glass-effect border-b border-slate-200/50">
            <div className="section-container h-full">
                <div className="flex items-center justify-between h-full">
                    {/* Logo - Synced with Footer */}
                    <Link to="/" className="flex items-center gap-2.5 group">
                        <div className="w-9 h-9 bg-purple-600 rounded-xl flex items-center justify-center group-hover:bg-purple-500 transition-all shadow-lg shadow-purple-500/20 group-hover:rotate-3">
                            <Mail className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-xl font-bold text-slate-900">Mail<span className="text-purple-600">Genie</span></span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center gap-8">
                        <a href="#features" className="nav-link">Features</a>
                        <a href="#pricing" className="nav-link">Pricing</a>
                        <div className="h-4 w-px bg-slate-200"></div>
                        {user ? (
                            <div className="flex items-center gap-4">
                                <Link to="/dashboard" className="nav-link">Dashboard</Link>
                                <button
                                    onClick={logout}
                                    className="px-4 py-2 text-sm font-semibold text-slate-600 hover:text-red-500 transition-colors"
                                >
                                    Logout
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center gap-4">
                                <Link to="/login" className="nav-link">Sign In</Link>
                                <Link to="/signup" className="btn-primary px-5 py-2 text-sm shadow-none rounded-lg">
                                    Get Started
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <button className="md:hidden text-slate-600" onClick={() => setIsOpen(!isOpen)}>
                        {isOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden absolute top-16 inset-x-0 bg-white border-b border-slate-200 p-4 space-y-4 shadow-xl">
                    <a href="#features" className="block nav-link text-lg px-2">Features</a>
                    <a href="#pricing" className="block nav-link text-lg px-2">Pricing</a>
                    <div className="pt-4 border-t border-slate-100 flex flex-col gap-4">
                        {user ? (
                            <Link to="/dashboard" className="btn-primary py-3">Dashboard</Link>
                        ) : (
                            <>
                                <Link to="/login" className="nav-link text-center py-2">Sign In</Link>
                                <Link to="/signup" className="btn-primary py-3">Get Started</Link>
                            </>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
