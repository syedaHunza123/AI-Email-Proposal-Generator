import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const InfoPage = ({ title, content }) => {
    return (
        <div className="flex flex-col min-h-screen bg-white text-slate-900 bg-mesh-purple">
            <Navbar />
            <main className="flex-grow pt-32 pb-20">
                <div className="section-container max-w-4xl bg-white/50 backdrop-blur-xl p-10 md:p-16 rounded-[3rem] border border-white shadow-2xl shadow-purple-500/5 mt-10">
                    <h1 className="text-5xl md:text-6xl font-black mb-12 text-slate-900 tracking-tighter leading-tight">{title}</h1>
                    <div className="prose prose-slate max-w-none text-slate-600 leading-[1.8] space-y-8 font-medium">
                        {content}
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export const APIDocs = () => (
    <InfoPage
        title="API Documentation"
        content={
            <>
                <p className="text-xl">Build powerful email automation with the MailGenie API. Integrate our advanced AI models directly into your workflow.</p>
                <h2 className="text-2xl font-black text-slate-900 mt-16 mb-6 tracking-tight">Authentication</h2>
                <p>All API requests require an API key to be sent in the <code>Authorization</code> header.</p>
                <pre className="bg-slate-900 p-6 rounded-2xl border border-slate-800 text-purple-400 overflow-x-auto font-mono text-sm shadow-xl">Authorization: Bearer YOUR_API_KEY</pre>
                <h2 className="text-2xl font-black text-slate-900 mt-16 mb-6 tracking-tight">Core Endpoints</h2>
                <div className="bg-white border border-slate-100 rounded-3xl p-8 shadow-sm">
                    <h3 className="text-xl font-bold text-purple-600 mb-4 flex items-center gap-2">
                        <span className="px-2 py-1 bg-purple-100 rounded-lg text-xs font-black">POST</span>
                        /v1/generate
                    </h3>
                    <p>Generate high-converting email drafts in real-time based on professional context.</p>
                </div>
            </>
        }
    />
);

export const Templates = () => (
    <InfoPage
        title="Premium Templates"
        content={
            <>
                <p className="text-xl">Every professional has a different voice. Our library of fine-tuned AI templates ensures yours sounds perfect every time.</p>
                <div className="grid md:grid-cols-2 gap-8 mt-12">
                    <div className="p-10 bg-slate-50 border border-slate-100 rounded-[2.5rem] hover:bg-white hover:shadow-2xl transition-all group">
                        <h3 className="text-2xl font-black text-slate-900 mb-4 group-hover:text-purple-600 transition-colors">Freelance King</h3>
                        <p className="text-sm font-medium leading-[1.8]">Optimized for Upwork and Fiverr. Focuses on proof of work and value proposition to land high-ticket clients.</p>
                    </div>
                    <div className="p-10 bg-slate-50 border border-slate-100 rounded-[2.5rem] hover:bg-white hover:shadow-2xl transition-all group">
                        <h3 className="text-2xl font-black text-slate-900 mb-4 group-hover:text-purple-600 transition-colors">Corporate Ghost</h3>
                        <p className="text-sm font-medium leading-[1.8]">Formal yet disruptive. Perfect for reaching out to busy decision makers at Fortune 500 companies.</p>
                    </div>
                </div>
            </>
        }
    />
);

export const AboutUs = () => (
    <InfoPage
        title="About MailGenie"
        content={
            <>
                <p className="text-xl font-bold text-slate-900">We are on a mission to end the "blank page anxiety" for every professional in the world.</p>
                <p>MailGenie started in a small apartment in 2024. Today, we process millions of tokens daily, helping freelancers, sales teams, and job seekers land their dream roles.</p>
                <div className="pt-8 grid grid-cols-3 gap-8 text-center border-t border-slate-100 mt-12">
                    <div><p className="text-3xl font-black text-purple-600">5k+</p><p className="text-xs uppercase font-bold text-slate-400">Users</p></div>
                    <div><p className="text-3xl font-black text-purple-600">1M+</p><p className="text-xs uppercase font-bold text-slate-400">Emails</p></div>
                    <div><p className="text-3xl font-black text-purple-600">99%</p><p className="text-xs uppercase font-bold text-slate-400">Satisfaction</p></div>
                </div>
            </>
        }
    />
);

export const Blog = () => (
    <InfoPage
        title="Developer Blog"
        content={
            <>
                <p className="text-xl">Insights from the intersection of AI and professional communication.</p>
                <div className="space-y-16 mt-16">
                    <article className="group cursor-pointer">
                        <h3 className="text-3xl font-black text-slate-900 group-hover:text-purple-600 transition-colors leading-tight mb-4">How to bypass the spam filter with AI-generated personalization</h3>
                        <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6 px-1">February 14, 2026 • Read time: 5m</p>
                        <p className="line-clamp-2">Learn the secrets of technical outreach that feels human and scales automatically using modern LLM chains.</p>
                    </article>
                    <article className="group cursor-pointer">
                        <h3 className="text-3xl font-black text-slate-900 group-hover:text-purple-600 transition-colors leading-tight mb-4">The anatomy of an Upwork proposal that lands a $10k contract</h3>
                        <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6 px-1">January 28, 2026 • Read time: 12m</p>
                        <p className="line-clamp-2">Detailed breakdown of the psychological triggers used in MailGenie's Freelance template.</p>
                    </article>
                </div>
            </>
        }
    />
);

export const PrivacyPolicy = () => (
    <InfoPage
        title="Privacy Policy"
        content={
            <>
                <p className="text-lg">Your data is yours. We treat your privacy with the same level of security as a vault.</p>
                <h2 className="text-2xl font-black text-slate-900 mt-16 mb-6 tracking-tight underline decoration-purple-600/20 underline-offset-8">1. Data Ownership</h2>
                <p>Any content generated using MailGenie is 100% owned by you. We do not use your generated drafts to train our public models without explicit permission.</p>
                <h2 className="text-2xl font-black text-slate-900 mt-16 mb-6 tracking-tight underline decoration-purple-600/20 underline-offset-8">2. Security Measures</h2>
                <p>All data is encrypted in transit using TLS 1.3 and at rest using AES-256 encryption.</p>
            </>
        }
    />
);

export const TermsOfService = () => (
    <InfoPage
        title="Terms of Service"
        content={
            <>
                <p className="text-lg">Usage of MailGenie implies acceptance of our core principles of fair and professional use.</p>
                <h2 className="text-2xl font-black text-slate-900 mt-16 mb-6 tracking-tight underline decoration-purple-600/20 underline-offset-8">1. Acceptable Use</h2>
                <p>Using MailGenie to generate phishing, illegal content, or harassment is strictly prohibited and will result in permanent account termination.</p>
                <h2 className="text-2xl font-black text-slate-900 mt-16 mb-6 tracking-tight underline decoration-purple-600/20 underline-offset-8">2. Fair Usage Policy</h2>
                <p>Our "Unlimited" plans are subject to reasonable human-scale usage to prevent API abuse.</p>
            </>
        }
    />
);
