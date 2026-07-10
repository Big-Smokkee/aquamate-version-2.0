import React from 'react';
import {
    AlertTriangle,
    TrendingDown,
    EyeOff,
    ShieldCheck,
    TrendingUp,
    BellRing,
    Bug
} from 'lucide-react';

const ProblemSolution = () => {
    return (
        <section className="py-16 lg:py-24 bg-base-200 text-base-content" id="impact">
            <div className="container mx-auto px-6 lg:px-12">

                {/* Section Header */}
                <div className="text-center max-w-2xl mx-auto mb-12">
                    <div className="inline-flex px-4 py-1.5 bg-emerald-100 text-emerald-800 font-bold rounded-full text-sm mb-4 border border-blue-100 tracking-wide inter items-center gap-1">
                        <Bug></Bug> Problem & Solution
                    </div>
                    <h2 className="text-3xl lg:text-4xl font-extrabold mb-4 text-transparent bg-clip-text bg-linear-to-r from-emerald-600 to-teal-500 raleway ">
                        Traditional Farming is a Guessing Game.
                    </h2>
                    <p className="text-lg text-base-content/70 raleway">
                        Water quality changes are invisible. By the time fish start dying, it's often too late. Aqua Mate changes this narrative.
                    </p>
                </div>

                {/* Comparison Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">

                    {/* Problem Card (The Old Way) */}
                    <div className="card bg-base-100 shadow-lg border-t-4 border-error">
                        <div className=" border-t-4 border-error relative">
                            <div className="absolute -top-10 -right-10 w-32 h-32 bg-red-400/20 rounded-full blur-3xl"></div>
                            <div className="card-body">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="p-3 bg-error/20 text-error rounded-xl">
                                        <EyeOff size={28} />
                                    </div>
                                    <h3 className="card-title text-2xl font-bold text-error raleway">The Old Way</h3>
                                </div>

                                <ul className="space-y-4 mb-6 text-base-content/80">
                                    <li className="flex items-start gap-3 inter">
                                        <AlertTriangle size={20} className="text-error shrink-0 mt-0.5" />
                                        <span><strong>Invisible Threats:</strong> Sudden pH drops & low dissolved oxygen go unnoticed until fish float.</span>
                                    </li>
                                    <li className="flex items-start gap-3 inter">
                                        <AlertTriangle size={20} className="text-error shrink-0 mt-0.5" />
                                        <span><strong>Manual Observation:</strong> Relies on visually checking the pond, which is impossible 24/7.</span>
                                    </li>
                                    <li className="flex items-start gap-3 inter">
                                        <TrendingDown size={20} className="text-error shrink-0 mt-0.5" />
                                        <span><strong>High Financial Risk:</strong> Average mortality rate sits at a dangerous <strong>25%</strong> per cycle.</span>
                                    </li>
                                </ul>

                                <div className="mt-auto pt-4 border-t border-base-200">
                                    <p className="text-sm font-semibold text-error text-center inter">
                                        Result: Constant anxiety & potential financial loss
                                    </p>
                                </div>
                            </div>
                        </div>

                    </div>

                    {/* Solution Card (The Aqua Mate Way) */}
                    <div className="card bg-base-100 shadow-xl border-t-4 border-success relative overflow-hidden">
                        {/* Subtle background glow for the solution card */}
                        <div className="absolute -top-10 -right-10 w-32 h-32 bg-success/10 rounded-full blur-2xl"></div>

                        <div className="card-body relative z-10">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="p-3 bg-success/10 text-success rounded-xl">
                                    <ShieldCheck size={28} />
                                </div>
                                <h3 className="card-title text-2xl raleway">With Aqua Mate</h3>
                            </div>

                            <ul className="space-y-4 mb-6 text-base-content/80 inter">
                                <li className="flex items-start gap-3">
                                    <BellRing size={20} className="text-success shrink-0 mt-0.5" />
                                    <span><strong>Instant Alerts:</strong> Get SMS & Email notifications the second pH, DO, or Temp drops below safe levels.</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <ShieldCheck size={20} className="text-success shrink-0 mt-0.5" />
                                    <span><strong>24/7 Smart Monitoring:</strong> Continuous tracking with cloud-based IoT hardware.</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <TrendingUp size={20} className="text-success shrink-0 mt-0.5" />
                                    <span><strong>Proven Profitability:</strong> Pilot tests prove a reduction in mortality rate to just <strong>9%</strong>.</span>
                                </li>
                            </ul>

                            <div className="mt-auto pt-4 border-t border-base-200 flex flex-col items-center inter">
                                <div className="badge badge-success badge-outline badge-lg mb-2 p-4 font-bold">
                                    Mortality Reduced by ~16%
                                </div>
                                <p className="text-sm font-semibold text-success">
                                    Result: Higher yield, higher income, peace of mind
                                </p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default ProblemSolution;