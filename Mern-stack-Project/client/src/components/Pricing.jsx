import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';

const plans = [
    {
        name: "Starter",
        price: "0",
        features: ["5 Generates / month", "Standard Templates", "24h History", "Community Support"],
        cta: "Start for Free",
        popular: false
    },
    {
        name: "Professional",
        price: "19",
        features: ["Unlimited Generates", "Premium AI Engine", "Full History Archive", "Priority Support", "Advanced Customization"],
        cta: "Get Started Now",
        popular: true
    },
    {
        name: "Enterprise",
        price: "49",
        features: ["Team Management", "API Access", "Custom Templates", "Dedicated Account Manager", "SSO & Security"],
        cta: "Contact Sales",
        popular: false
    }
];

const Pricing = () => {
    const handleCheckout = (planName) => {
        toast.loading(`Initializing secure checkout for ${planName}...`, { duration: 2000 });
        setTimeout(() => {
            toast.success('Successfully redirected to Stripe Checkout (Sandbox Mode)');
        }, 2000);
    };

    return (
        <section id="pricing" className="py-32 bg-slate-50 relative overflow-hidden">
            <div className="section-container relative z-10">
                <div className="text-center mb-20">
                    <h2 className="text-4xl font-bold mb-6 tracking-tight text-slate-900 leading-tight">Flexible plans for everyone</h2>
                    <p className="text-slate-500 text-xl font-medium max-w-2xl mx-auto">
                        Whether you're a freelancer starting out or a growing team, we have a plan for you.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {plans.map((plan, i) => (
                        <div
                            key={i}
                            className={`p-12 rounded-[2.5rem] flex flex-col transition-all duration-500 relative ${plan.popular ? 'bg-white border-2 border-purple-600 shadow-2xl shadow-purple-500/10' : 'bg-white/50 border border-slate-200'}`}
                        >
                            {plan.popular && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-purple-600 text-white text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full shadow-lg">
                                    Most Popular
                                </div>
                            )}

                            <div className="mb-10 text-center">
                                <span className="text-sm font-bold text-purple-600 uppercase tracking-widest mb-4 inline-block">
                                    {plan.name}
                                </span>
                                <div className="flex items-baseline justify-center gap-1 mt-2">
                                    <span className="text-6xl font-black text-slate-900 tracking-tighter">${plan.price}</span>
                                    <span className="text-slate-400 font-bold text-sm tracking-wide">/mo</span>
                                </div>
                            </div>

                            <ul className="space-y-5 mb-12 flex-grow">
                                {plan.features.map((f, idx) => (
                                    <li key={idx} className="flex items-center gap-4 text-slate-600 font-medium text-sm">
                                        <div className="w-5 h-5 rounded-full bg-purple-100 flex items-center justify-center shrink-0 shadow-sm border border-purple-200">
                                            <Check className="w-3 h-3 text-purple-600" />
                                        </div>
                                        {f}
                                    </li>
                                ))}
                            </ul>

                            <button
                                onClick={() => handleCheckout(plan.name)}
                                className={`w-full py-5 rounded-2xl font-black text-sm tracking-widest uppercase transition-all duration-300 ${plan.popular ? 'btn-primary' : 'bg-slate-100 text-slate-900 border border-slate-200 hover:bg-slate-200 shadow-sm'}`}
                            >
                                {plan.cta}
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Pricing;
