import { Zap, Target, Briefcase, Copy, History, Sparkles } from 'lucide-react';

const featureList = [
    {
        icon: <Briefcase className="w-6 h-6 text-purple-600" />,
        title: "Freelance Proposals",
        desc: "Generate tailored proposals for Upwork, Fiverr, and LinkedIn that stand out."
    },
    {
        icon: <Target className="w-6 h-6 text-purple-600" />,
        title: "Job Applications",
        desc: "Custom cover letters and follow-up emails matched to the company's culture."
    },
    {
        icon: <Zap className="w-6 h-6 text-purple-600" />,
        title: "Cold Emailing",
        desc: "Personalized outreach at scale. Perfect for sales and networking."
    },
    {
        icon: <History className="w-6 h-6 text-purple-600" />,
        title: "History Tracking",
        desc: "Access your previously generated content anytime from your dashboard."
    },
    {
        icon: <Copy className="w-6 h-6 text-purple-600" />,
        title: "Quick Export",
        desc: "One-click copy to clipboard with perfect formatting preserved."
    },
    {
        icon: <Sparkles className="w-6 h-6 text-purple-600" />,
        title: "Smart Context",
        desc: "Our AI understands job descriptions and adapts the tone accordingly."
    }
];

const Features = () => {
    return (
        <section id="features" className="py-32 bg-white">
            <div className="section-container">
                <div className="max-w-2xl mb-24 px-4 md:px-0">
                    <h2 className="text-4xl font-bold mb-6 tracking-tight text-slate-900 leading-tight">Built for modern professionals</h2>
                    <p className="text-slate-500 text-xl font-medium">
                        Everything you need to communicate more effectively and land more opportunities.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {featureList.map((f, i) => (
                        <div key={i} className="group p-10 rounded-3xl bg-slate-50 border border-slate-100 hover:border-purple-200 hover:bg-white hover:shadow-2xl hover:shadow-purple-500/5 transition-all duration-300">
                            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mb-8 border border-slate-100 group-hover:border-purple-100 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-sm">
                                {f.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-4 text-slate-900 tracking-tight">{f.title}</h3>
                            <p className="text-slate-500 text-base leading-relaxed font-medium">
                                {f.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
