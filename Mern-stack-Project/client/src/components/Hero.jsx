import { Link } from 'react-router-dom';
import { ArrowRight, Mail, Check } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <div className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-mesh-purple">
            <div className="section-container relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-100 border border-purple-200 text-purple-700 text-xs font-bold mb-10 shadow-sm shadow-purple-200/50">
                        <span className="flex h-2 w-2 rounded-full bg-purple-600 animate-pulse"></span>
                        Version 2.0 Now Live
                    </div>

                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-8 text-slate-900 leading-[1.1]">
                        Write professional <br className="hidden md:block" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600 text-word-spacing">emails with AI.</span>
                    </h1>

                    <p className="text-slate-600 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed font-medium">
                        MailGenie helps you craft winning freelance proposals and job applications in seconds. Join 5,000+ professionals saving hours every week.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-5 justify-center items-center mb-24">
                        <Link to="/signup" className="btn-primary px-10 py-4 text-lg w-full sm:w-auto gap-3 rounded-2xl">
                            Get Started for Free <ArrowRight className="w-6 h-6" />
                        </Link>
                        <a href="#features" className="px-10 py-4 text-lg w-full sm:w-auto font-bold text-slate-600 hover:text-purple-600 transition-colors">
                            See how it works
                        </a>
                    </div>

                    <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-6 pt-12 border-t border-slate-200">
                        {[
                            "Freelance Proposals",
                            "Job Applications",
                            "Cold Outreach",
                            "Fast & Secure"
                        ].map((item, idx) => (
                            <div key={idx} className="flex items-center gap-2.5 text-slate-500 text-sm font-bold tracking-tight">
                                <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center">
                                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                                </div>
                                {item}
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Hero;
