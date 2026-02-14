import { Mail, Github, Twitter, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-slate-50 border-t border-slate-200 py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center gap-2.5 mb-6">
                            <div className="p-2 bg-purple-600 rounded-xl shadow-lg shadow-purple-500/10">
                                <Mail className="w-5 h-5 text-white" />
                            </div>
                            <span className="text-2xl font-bold text-slate-900 tracking-tight">Mail<span className="text-purple-600">Genie</span></span>
                        </div>
                        <p className="text-slate-500 max-w-sm mb-8 leading-relaxed">
                            MailGenie is the ultimate AI-powered companion for professionals. Generate, optimize, and land your next big thing with ease.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 flex items-center justify-center bg-white border border-slate-200 rounded-xl text-slate-400 hover:text-purple-600 hover:border-purple-200 hover:shadow-lg transition-all">
                                <Github className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 flex items-center justify-center bg-white border border-slate-200 rounded-xl text-slate-400 hover:text-purple-600 hover:border-purple-200 hover:shadow-lg transition-all">
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 flex items-center justify-center bg-white border border-slate-200 rounded-xl text-slate-400 hover:text-purple-600 hover:border-purple-200 hover:shadow-lg transition-all">
                                <Linkedin className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-slate-900 font-bold mb-6 tracking-tight">Product</h4>
                        <ul className="space-y-4 text-slate-500 text-sm">
                            <li><Link to="/#features" className="hover:text-purple-600 transition-colors">Features</Link></li>
                            <li><Link to="/#pricing" className="hover:text-purple-600 transition-colors">Pricing</Link></li>
                            <li><Link to="/api-docs" className="hover:text-purple-600 transition-colors">API Docs</Link></li>
                            <li><Link to="/templates" className="hover:text-purple-600 transition-colors">Templates</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-slate-900 font-bold mb-6 tracking-tight">Company</h4>
                        <ul className="space-y-4 text-slate-500 text-sm">
                            <li><Link to="/about" className="hover:text-purple-600 transition-colors">About Us</Link></li>
                            <li><Link to="/blog" className="hover:text-purple-600 transition-colors">Blog</Link></li>
                            <li><Link to="/privacy" className="hover:text-purple-600 transition-colors">Privacy Policy</Link></li>
                            <li><Link to="/terms" className="hover:text-purple-600 transition-colors">Terms of Service</Link></li>
                        </ul>
                    </div>
                </div>
                <div className="pt-8 border-t border-slate-200 text-center text-slate-400 text-xs font-medium uppercase tracking-widest">
                    © {new Date().getFullYear()} MailGenie AI. Built with ❤️ for professionals.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
