import React from 'react';
import { CheckCircle2, TrendingUp, ShieldCheck, Zap, ArrowRight } from 'lucide-react';

const PricingROI = () => {
    return (
        <section className="py-20 bg-base-200 relative" id="pricing">
            {/* Decorative Background Elements */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-linear-to-l from-success/5 to-transparent pointer-events-none"></div>

            <div className="container mx-auto px-6 lg:px-12 relative z-10">

                <div className="flex flex-col lg:flex-row items-center gap-16">

                    {/* Left Side: ROI & Value Proposition */}
                    <div className="lg:w-1/2 flex flex-col gap-8">
                        <div>
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-success/10 text-success text-sm font-bold mb-6 tracking-wide uppercase shadow-sm inter">
                                <TrendingUp size={18} />
                                Smart Investment, Maximum Return
                            </div>
                            <h2 className="text-4xl lg:text-5xl font-extrabold leading-tight mb-6 text-base-content space">
                                Pay for the Device. <br />
                                <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-500 to-teal-500">
                                    Save the Harvest.
                                </span>
                            </h2>
                            <p className="text-lg text-base-content/70 leading-relaxed raleway">
                                Aqua Mate is not an expense; it's a shield for your pond. By reducing mortality from 25% down to 9%, the system practically pays for itself within the first few production cycles.
                            </p>
                        </div>

                        {/* ROI Stats Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 inter">
                            <div className="p-5 bg-base-100 rounded-2xl border border-base-300 shadow-md flex items-start gap-4">
                                <div className="p-2 bg-info/10 text-info rounded-lg shrink-0">
                                    <Zap size={24} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg">16% More Yield</h4>
                                    <p className="text-sm text-base-content/60">Average mortality reduction in pilot tests.</p>
                                </div>
                            </div>
                            <div className="p-5 bg-base-100 rounded-2xl border border-base-300 shadow-md flex items-start gap-4">
                                <div className="p-2 bg-success/10 text-success rounded-lg shrink-0">
                                    <ShieldCheck size={24} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg">2-3 Yr Recovery</h4>
                                    <p className="text-sm text-base-content/60">Designed for fast capital recovery.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Side: The Pricing Card */}
                    <div className="lg:w-1/2 w-full max-w-md mx-auto lg:mx-0 inter">
                        <div className="relative bg-base-100 rounded-[40px] shadow-2xl border border-base-200 overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">

                            {/* Vibrant Top Accent */}
                            <div className="h-3 w-full bg-linear-to-r from-emerald-400 via-teal-400 to-cyan-500"></div>

                            <div className="p-8 lg:p-10">
                                <h3 className="text-2xl font-bold mb-2">Aqua Mate Starter</h3>
                                <p className="text-base-content/60 text-sm mb-6">Everything you need for a 200 sq. meter pond.</p>

                                {/* Price Display */}
                                <div className="flex items-end gap-2 mb-2">
                                    <span className="text-5xl font-extrabold text-base-content">৳2,990</span>
                                    <span className="text-lg text-base-content/50 font-medium mb-1">/ device</span>
                                </div>
                                <div className="text-sm font-semibold text-emerald-600 mb-8 bg-emerald-50 inline-block px-3 py-1 rounded-md">
                                    + ৳290 / month for Cloud & SMS
                                </div>

                                {/* Feature List */}
                                <ul className="space-y-4 mb-10">
                                    {[
                                        "1x Waterproof ESP32 Node",
                                        "pH, DO & Temp Sensors Included",
                                        "Real-time Mobile Dashboard",
                                        "Instant SMS & Email Alerts",
                                        "24/7 Cloud Data Sync",
                                        "Future-proof for Marketplace"
                                    ].map((feature, index) => (
                                        <li key={index} className="flex items-center gap-3 text-base-content/80 font-medium">
                                            <CheckCircle2 size={20} className="text-emerald-500 shrink-0" />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>

                                {/* CTA Button */}
                                <button className="w-full btn btn-primary btn-lg rounded-2xl text-lg shadow-lg shadow-primary/30 group  bg-linear-to-r from-emerald-600 to-teal-600  raleway">
                                    Pre-Order Now
                                    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                                </button>
                                <p className="text-center text-xs text-base-content/40 mt-4">
                                    *Installation guide included in Bengali & English
                                </p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default PricingROI;