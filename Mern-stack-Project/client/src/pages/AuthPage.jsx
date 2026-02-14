import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, ArrowRight, Loader2, CheckCircle2 } from 'lucide-react';
import { toast } from 'react-hot-toast';

const AuthPage = ({ login, type }) => {
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: ''
    });
    const navigate = useNavigate();

    const isLogin = type === 'login';

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        // Mock authentication delay
        setTimeout(() => {
            login({
                name: formData.name || formData.email.split('@')[0],
                email: formData.email
            });
            toast.success(isLogin ? 'Welcome back!' : 'Account created successfully!');
            setLoading(false);
            navigate('/dashboard');
        }, 800);
    };

    return (
        <div className="min-h-screen grid lg:grid-cols-2 bg-white text-slate-900 selection:bg-purple-500/30">
            {/* Left Side: Dynamic Info Panel */}
            <div className="hidden lg:flex flex-col justify-between p-16 bg-slate-50 border-r border-slate-100 relative overflow-hidden bg-mesh-purple">
                <div className="relative z-10">
                    <Link to="/" className="flex items-center gap-4 mb-24">
                        <div className="w-12 h-12 bg-purple-600 rounded-2xl flex items-center justify-center shadow-xl shadow-purple-500/20">
                            <Mail className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-2xl font-black text-slate-900">Mail<span className="text-purple-600">Genie</span></span>
                    </Link>

                    <div className="space-y-12 max-w-lg">
                        <h2 className="text-5xl font-black text-slate-900 leading-[1.2]">
                            The smartest way to <br />
                            <span className="text-purple-600 italic">write professional emails.</span>
                        </h2>
                        <div className="space-y-10">
                            {[
                                "AI-powered freelance proposals in seconds",
                                "Tailored job application emails that get noticed",
                                "Professional cold outreach templates",
                                "One-click copy and history tracking"
                            ].map((text, i) => (
                                <div key={i} className="flex items-center gap-5 text-slate-600">
                                    <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center border border-purple-200 shadow-sm shrink-0">
                                        <CheckCircle2 className="w-4.5 h-4.5 text-purple-600" />
                                    </div>
                                    <span className="text-lg font-bold tracking-wide leading-relaxed">{text}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="relative z-10 pt-16 border-t border-slate-200/60">
                    <div className="p-10 bg-white/70 backdrop-blur-md border border-white rounded-[2.5rem] shadow-2xl shadow-purple-500/5">
                        <p className="text-lg text-slate-600 italic leading-relaxed font-medium">
                            "MailGenie saved me at least 10 hours a week on client outreach. The proposals it generates are better than what I used to write manually."
                        </p>
                        <div className="mt-8 flex items-center gap-5">
                            <div className="w-12 h-12 rounded-2xl bg-purple-600 flex items-center justify-center text-white font-black shadow-lg shadow-purple-500/20 text-lg">AR</div>
                            <div>
                                <p className="text-base font-black text-slate-900">Alex Rivera</p>
                                <p className="text-xs text-slate-400 uppercase tracking-widest font-bold">Independent Developer</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Side: Auth Form */}
            <div className="flex items-center justify-center p-8 bg-white relative">
                <div className="lg:hidden absolute top-8 left-8">
                    <Link to="/" className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/10">
                            <Mail className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-xl font-bold text-slate-900">Mail<span className="text-purple-600">Genie</span></span>
                    </Link>
                </div>

                <div className="w-full max-w-[440px]">
                    <div className="mb-16 lg:text-left text-center">
                        <h1 className="text-4xl font-black text-slate-900 mb-6 tracking-tight">
                            {isLogin ? 'Welcome back' : 'Create Account'}
                        </h1>
                        <p className="text-slate-500 font-medium text-lg leading-relaxed max-w-[360px]">
                            {isLogin ? 'Enter your credentials to access your workspace' : 'Join thousands of professionals saving time with AI.'}
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-10">
                        {!isLogin && (
                            <div className="space-y-4">
                                <label className="text-[12px] font-black uppercase tracking-[0.2em] text-slate-400 ml-1">Full Name</label>
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-purple-600 transition-colors z-10">
                                        <User className="w-5 h-5" />
                                    </div>
                                    <input
                                        type="text"
                                        required
                                        className="w-full h-16 bg-slate-50 border border-slate-200 rounded-2xl pl-14 pr-4 text-base font-medium focus:outline-none focus:ring-4 focus:ring-purple-500/10 focus:border-purple-600 focus:bg-white transition-all placeholder:text-slate-300"
                                        placeholder="John Doe"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    />
                                </div>
                            </div>
                        )}

                        <div className="space-y-4">
                            <label className="text-[12px] font-black uppercase tracking-[0.2em] text-slate-400 ml-1">Email Address</label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-purple-600 transition-colors z-10">
                                    <Mail className="w-5 h-5" />
                                </div>
                                <input
                                    type="email"
                                    required
                                    className="w-full h-16 bg-slate-50 border border-slate-200 rounded-2xl pl-14 pr-4 text-base font-medium focus:outline-none focus:ring-4 focus:ring-purple-500/10 focus:border-purple-600 focus:bg-white transition-all placeholder:text-slate-300"
                                    placeholder="name@company.com"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-center justify-between ml-1">
                                <label className="text-[12px] font-black uppercase tracking-[0.2em] text-slate-400">Password</label>
                                {isLogin && (
                                    <button type="button" className="text-[11px] font-black text-purple-600 hover:text-purple-800 uppercase tracking-widest">Forgot?</button>
                                )}
                            </div>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-purple-600 transition-colors z-10">
                                    <Lock className="w-5 h-5" />
                                </div>
                                <input
                                    type="password"
                                    required
                                    className="w-full h-16 bg-slate-50 border border-slate-200 rounded-2xl pl-14 pr-4 text-base font-medium focus:outline-none focus:ring-4 focus:ring-purple-500/10 focus:border-purple-600 focus:bg-white transition-all placeholder:text-slate-300"
                                    placeholder="••••••••"
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="btn-primary w-full h-16 text-base rounded-2xl shadow-2xl shadow-purple-600/20 group overflow-hidden relative"
                        >
                            {loading ? (
                                <Loader2 className="w-6 h-6 animate-spin mx-auto" />
                            ) : (
                                <div className="flex items-center justify-center gap-3">
                                    <span className="font-black uppercase tracking-widest text-sm">{isLogin ? 'Sign in to Workspace' : 'Create My Account'}</span>
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </div>
                            )}
                        </button>
                    </form>

                    <div className="mt-20 text-center">
                        <p className="text-slate-500 font-bold text-base">
                            {isLogin ? "Don't have an account? " : "Already have an account? "}
                            <Link
                                to={isLogin ? '/signup' : '/login'}
                                className="text-purple-600 hover:text-purple-800 font-black ml-1 transition-colors underline underline-offset-8 decoration-purple-600/20 hover:decoration-purple-600"
                            >
                                {isLogin ? 'Sign up for free' : 'Sign in instead'}
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AuthPage;
