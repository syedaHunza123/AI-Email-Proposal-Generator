import { useState, useEffect } from 'react';
import {
    Plus,
    History,
    Copy,
    Check,
    Loader2,
    Mail,
    Briefcase,
    Mail as MailIcon,
    Target,
    LogOut,
    Send,
    Trash2,
    Clock,
    LayoutDashboard,
    Sparkles
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const templateTypes = [
    { id: 'freelance', label: 'Freelance Proposal', icon: <Briefcase className="w-4 h-4" /> },
    { id: 'job', label: 'Job Application', icon: <Target className="w-4 h-4" /> },
    { id: 'cold', label: 'Cold Email', icon: <MailIcon className="w-4 h-4" /> },
];

const Dashboard = ({ user, logout }) => {
    const [activeTab, setActiveTab] = useState('generate');
    const [selectedType, setSelectedType] = useState('freelance');
    const [loading, setLoading] = useState(false);
    const [history, setHistory] = useState([]);
    const [generatedResult, setGeneratedResult] = useState(null);
    const [copied, setCopied] = useState(false);

    const [inputs, setInputs] = useState({
        myName: user?.name || '',
        clientName: '',
        jobTitle: '',
        companyName: '',
        skills: '',
        experience: '',
        valueProp: ''
    });

    useEffect(() => {
        fetchHistory();
    }, []);

    const fetchHistory = async () => {
        try {
            const res = await axios.get(`${API_BASE_URL}/history`);
            setHistory(res.data || []);
        } catch (err) {
            console.error('Error fetching history:', err);
        }
    };

    const handleInputChange = (e) => {
        setInputs({ ...inputs, [e.target.name]: e.target.value });
    };

    const handleGenerate = async (e) => {
        e.preventDefault();
        setLoading(true);
        setGeneratedResult(null);

        try {
            const res = await axios.post(`${API_BASE_URL}/generate`, {
                type: selectedType,
                inputs: inputs
            });
            setGeneratedResult(res.data);
            fetchHistory();
            toast.success('Generated successfully!');
        } catch (err) {
            toast.error('Failed to generate. Is the server running?');
        } finally {
            setLoading(false);
        }
    };

    const copyToClipboard = (text) => {
        if (!text) return;
        navigator.clipboard.writeText(text);
        setCopied(true);
        toast.success('Copied!');
        setTimeout(() => setCopied(false), 2000);
    };

    const handleDeleteHistory = async (id) => {
        try {
            await axios.delete(`${API_BASE_URL}/history/${id}`);
            setHistory(history.filter(item => item.id !== id));
            toast.success('Deleted successfully');
        } catch (err) {
            toast.error('Failed to delete item');
        }
    };

    const handleUpgrade = () => {
        toast.loading('Redirecting to Stripe...', { duration: 2000 });
        setTimeout(() => {
            toast.success('Payment portal opened! (Simulation)');
        }, 2000);
    };

    return (
        <div className="flex min-h-screen bg-white">
            {/* App Sidebar */}
            <aside className="w-72 bg-white border-r border-slate-100 hidden lg:flex flex-col">
                <div className="p-8 pb-4">
                    <div className="flex items-center gap-3 mb-14 px-2">
                        <div className="w-10 h-10 bg-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/20">
                            <Mail className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-xl font-bold text-slate-900">Mail<span className="text-purple-600">Genie</span></span>
                    </div>

                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-6 px-2">Menu</div>
                    <nav className="space-y-2">
                        <button
                            onClick={() => setActiveTab('generate')}
                            className={`w-full flex items-center gap-3 px-4 py-4 text-sm font-bold rounded-2xl transition-all ${activeTab === 'generate' ? 'bg-purple-50 text-purple-700 shadow-sm' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'}`}
                        >
                            <LayoutDashboard className="w-5 h-5" />
                            Workplace
                        </button>
                        <button
                            onClick={() => setActiveTab('history')}
                            className={`w-full flex items-center gap-3 px-4 py-4 text-sm font-bold rounded-2xl transition-all ${activeTab === 'history' ? 'bg-purple-50 text-purple-700 shadow-sm' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'}`}
                        >
                            <History className="w-5 h-5" />
                            Exports
                        </button>
                    </nav>
                </div>

                <div className="mt-auto p-6 space-y-6">
                    <div className="bg-gradient-to-br from-purple-600 to-indigo-700 rounded-3xl p-8 text-white overflow-hidden relative group shadow-xl shadow-purple-200">
                        <Sparkles className="absolute -top-4 -right-4 w-24 h-24 rotate-12 opacity-10 group-hover:scale-110 transition-transform" />
                        <h4 className="font-bold mb-2 relative z-10 text-lg">Pro Plan</h4>
                        <p className="text-xs text-purple-100 mb-6 opacity-80 relative z-10 leading-relaxed">Unlock unlimited AI generations and early features.</p>
                        <button
                            onClick={handleUpgrade}
                            className="w-full py-3 bg-white text-purple-600 text-xs font-black uppercase tracking-widest rounded-xl hover:bg-purple-50 transition-colors relative z-10 shadow-lg shadow-black/10"
                        >
                            Upgrade
                        </button>
                    </div>

                    <div className="flex items-center gap-4 p-3 bg-slate-50 border border-slate-100 rounded-2xl">
                        <div className="w-12 h-12 rounded-xl bg-purple-600 flex items-center justify-center text-white font-black shadow-lg shadow-purple-500/10 text-lg">
                            {user?.name?.charAt(0)}
                        </div>
                        <div className="flex-grow min-w-0">
                            <p className="text-sm font-black text-slate-900 truncate">{user?.name}</p>
                            <button onClick={logout} className="text-[10px] font-bold text-slate-400 hover:text-red-500 transition-colors uppercase tracking-widest flex items-center gap-1.5 mt-0.5">
                                <LogOut className="w-3.5 h-3.5" />
                                Logout
                            </button>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Content Area */}
            <main className="flex-grow flex flex-col min-w-0 overflow-hidden bg-slate-50/50">
                <header className="h-20 border-b border-slate-100 flex items-center justify-between px-10 bg-white font-bold text-slate-400 text-[10px] uppercase tracking-[0.2em]">
                    <span>{activeTab === 'generate' ? 'Generate Copy' : 'Recent Exports'}</span>
                    <div className="hidden md:flex gap-6">
                        <span className="text-emerald-500 flex items-center gap-2"><div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div> AI Server: Live</span>
                    </div>
                </header>

                <div className="flex-grow overflow-auto p-10 md:p-14">
                    {activeTab === 'generate' ? (
                        <div className="max-w-6xl mx-auto grid grid-cols-1 xl:grid-cols-5 gap-14">
                            {/* Inputs Column */}
                            <div className="xl:col-span-2 space-y-12">
                                <div className="space-y-6">
                                    <h2 className="text-4xl font-black text-slate-900 leading-tight">Create a <br />professional draft</h2>
                                    <div className="flex gap-2 p-1.5 bg-white border border-slate-200 rounded-2xl shadow-sm">
                                        {templateTypes.map((t) => (
                                            <button
                                                key={t.id}
                                                onClick={() => setSelectedType(t.id)}
                                                className={`flex-1 flex items-center justify-center gap-2.5 px-3 py-3 rounded-[1rem] text-[10px] font-black uppercase tracking-widest transition-all ${selectedType === t.id ? 'bg-purple-600 text-white shadow-lg' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'}`}
                                            >
                                                {t.icon}
                                                <span className="hidden xl:inline">{t.label.split(' ')[0]}</span>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <form onSubmit={handleGenerate} className="space-y-8 bg-white p-12 rounded-[2.5rem] border border-slate-200/50 shadow-2xl shadow-slate-200/20">
                                    <div className="space-y-8">
                                        <div className="grid grid-cols-2 gap-8">
                                            <div className="space-y-3">
                                                <label className="text-[10px] font-black uppercase tracking-[0.1em] text-slate-400 ml-1">My Name</label>
                                                <input name="myName" className="input-base text-sm h-12" value={inputs.myName} onChange={handleInputChange} required />
                                            </div>
                                            <div className="space-y-3">
                                                <label className="text-[10px] font-black uppercase tracking-[0.1em] text-slate-400 ml-1">Recipient</label>
                                                <input name="clientName" className="input-base text-sm h-12" placeholder="Optional" value={inputs.clientName} onChange={handleInputChange} />
                                            </div>
                                        </div>

                                        <div className="space-y-3">
                                            <label className="text-[10px] font-black uppercase tracking-[0.1em] text-slate-400 ml-1">Role / Position</label>
                                            <input name="jobTitle" className="input-base text-sm h-12" placeholder="e.g. Lead Designer" value={inputs.jobTitle} onChange={handleInputChange} required />
                                        </div>

                                        <div className="space-y-3">
                                            <label className="text-[10px] font-black uppercase tracking-[0.1em] text-slate-400 ml-1">{selectedType === 'freelance' ? 'Core Skills' : 'Target Company'}</label>
                                            <input name={selectedType === 'freelance' ? 'skills' : 'companyName'} className="input-base text-sm h-12" placeholder={selectedType === 'freelance' ? 'React, NodeJS' : 'Stripe'} value={selectedType === 'freelance' ? inputs.skills : inputs.companyName} onChange={handleInputChange} required />
                                        </div>

                                        <div className="space-y-3">
                                            <label className="text-[10px] font-black uppercase tracking-[0.1em] text-slate-400 ml-1">{selectedType === 'cold' ? 'Key Value Proposition' : 'Your Experience'}</label>
                                            <textarea name={selectedType === 'cold' ? 'valueProp' : 'experience'} rows="5" className="input-base resize-none text-sm p-5 leading-relaxed" value={selectedType === 'cold' ? inputs.valueProp : inputs.experience} onChange={handleInputChange} />
                                        </div>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="btn-primary w-full h-16 rounded-2xl text-base font-black uppercase tracking-widest flex items-center justify-center gap-3 shadow-2xl shadow-purple-600/20"
                                    >
                                        {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : <><Send className="w-5 h-5" /> Generate</>}
                                    </button>
                                </form>
                            </div>

                            {/* Preview Column */}
                            <div className="xl:col-span-3 flex flex-col min-h-[700px]">
                                <div className="flex items-center justify-between mb-8 px-2">
                                    <h3 className="text-xs font-black text-slate-900 uppercase tracking-[0.2em]">Generated Copy</h3>
                                    {generatedResult && (
                                        <button
                                            onClick={() => copyToClipboard(generatedResult.content)}
                                            className="flex items-center gap-2.5 text-[11px] font-black uppercase tracking-widest text-purple-600 bg-purple-100 hover:bg-purple-200 px-6 py-2.5 rounded-xl transition-all shadow-sm"
                                        >
                                            {copied ? 'Copied!' : 'Copy to Clipboard'}
                                            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                                        </button>
                                    )}
                                </div>

                                <div className="flex-grow bg-white border border-slate-100 rounded-[3rem] relative overflow-hidden shadow-2xl shadow-slate-200/20">
                                    {loading && (
                                        <div className="absolute inset-0 z-20 flex items-center justify-center bg-white/90 backdrop-blur-sm transition-all duration-500">
                                            <div className="flex flex-col items-center gap-6">
                                                <div className="w-16 h-16 border-[4px] border-purple-100 border-t-purple-600 rounded-full animate-spin"></div>
                                                <p className="text-[11px] font-black uppercase tracking-[0.3em] text-purple-600 animate-pulse">Drafting with AI...</p>
                                            </div>
                                        </div>
                                    )}

                                    <div className="p-16 h-full overflow-auto">
                                        {generatedResult ? (
                                            <div className="prose prose-purple max-w-none">
                                                <p className="text-slate-700 whitespace-pre-wrap leading-[2.2] text-xl font-medium font-sans">
                                                    {generatedResult.content}
                                                </p>
                                            </div>
                                        ) : !loading && (
                                            <div className="h-full flex flex-col items-center justify-center text-slate-300">
                                                <div className="w-24 h-24 bg-slate-50 border border-slate-100 rounded-[2.5rem] flex items-center justify-center mb-8 shadow-inner">
                                                    <MailIcon className="w-10 h-10 opacity-20" />
                                                </div>
                                                <p className="text-sm font-bold opacity-40 uppercase tracking-[0.2em]">Output will appear here</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        /* History Section */
                        <div className="max-w-4xl mx-auto pt-6">
                            <div className="mb-14">
                                <h2 className="text-5xl font-black text-slate-900 mb-3 tracking-tighter">History</h2>
                                <p className="text-slate-500 text-lg font-medium">Manage your previously generated professional content.</p>
                            </div>

                            {history.length > 0 ? (
                                <div className="grid gap-8">
                                    {history.map((item) => (
                                        <div key={item.id} className="p-10 bg-white border border-slate-100 rounded-[2.5rem] hover:shadow-2xl hover:shadow-purple-500/5 transition-all group flex flex-col md:flex-row gap-12">
                                            <div className="flex-grow min-w-0">
                                                <div className="flex items-center gap-5 mb-8">
                                                    <div className="px-4 py-1.5 bg-purple-100 text-[10px] font-black text-purple-700 uppercase tracking-widest rounded-lg border border-purple-200/50">
                                                        {item.type}
                                                    </div>
                                                    <div className="flex items-center gap-2 text-slate-400 text-[10px] uppercase font-bold tracking-[0.1em]">
                                                        <Clock className="w-4 h-4" />
                                                        {new Date(item.createdAt).toLocaleDateString()}
                                                    </div>
                                                </div>
                                                <p className="text-slate-600 text-lg leading-[1.8] line-clamp-4 font-medium italic">
                                                    "{item.content}"
                                                </p>
                                            </div>
                                            <div className="flex md:flex-col gap-4 justify-center border-t md:border-t-0 md:border-l border-slate-50 pt-8 md:pt-0 md:pl-12 shrink-0">
                                                <button
                                                    onClick={() => copyToClipboard(item.content)}
                                                    className="w-14 h-14 flex items-center justify-center rounded-2xl bg-white border border-slate-100 text-slate-400 hover:text-purple-600 hover:border-purple-200 hover:shadow-xl hover:-translate-y-1 transition-all"
                                                    title="Copy"
                                                >
                                                    <Copy className="w-6 h-6" />
                                                </button>
                                                <button
                                                    onClick={() => handleDeleteHistory(item.id)}
                                                    className="w-14 h-14 flex items-center justify-center rounded-2xl bg-white border border-slate-100 text-slate-400 hover:text-red-500 hover:border-red-100 hover:shadow-xl hover:-translate-y-1 transition-all"
                                                    title="Delete"
                                                >
                                                    <Trash2 className="w-6 h-6" />
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="py-32 text-center bg-white border-2 border-dashed border-slate-100 rounded-[3rem]">
                                    <Clock className="w-20 h-20 text-slate-100 mx-auto mb-8" />
                                    <p className="text-slate-400 text-lg font-bold uppercase tracking-widest">Your story is empty</p>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default Dashboard;
