import React from 'react';
import { Cpu, Wifi, MessageSquareText } from 'lucide-react';

const HowItWorks = () => {
    const steps = [
        {
            id: 1,
            title: "Install the Node",
            description: "Drop the waterproof Aqua Mate device into your pond. The ESP32 sensors start reading pH, DO, and Temp instantly.",
            icon: <Cpu size={40} className="text-white" />,
            gradient: "from-cyan-500 to-blue-500", // Vibrant Aqua Blue
            shadow: "shadow-blue-500/30"
        },
        {
            id: 2,
            title: "Smart Cloud Sync",
            description: "Data is transmitted via WiFi (or GSM) to our secure cloud database, where the system analyzes the water health 24/7.",
            icon: <Wifi size={40} className="text-white" />,
            gradient: "from-purple-500 to-indigo-500", // Vibrant Purple
            shadow: "shadow-purple-500/30"
        },
        {
            id: 3,
            title: "Instant SMS Alerts",
            description: "If parameters hit critical thresholds, you and your workers get an immediate SMS. Prevent the loss before it happens.",
            icon: <MessageSquareText size={40} className="text-white" />,
            gradient: "from-emerald-400 to-green-500", // Vibrant Success Green
            shadow: "shadow-emerald-500/30"
        }
    ];

    return (
        <section className="py-20 bg-base-100 relative overflow-hidden" id="how-it-works">
            {/* Decorative background blur to make it vibrant */}
            <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl -z-10"></div>
            <div className="absolute bottom-10 right-10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl -z-10"></div>

            <div className="container mx-auto px-6 lg:px-12 relative z-10">

                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-4xl font-extrabold mb-4 bg-linear-to-r from-primary to-secondary bg-clip-text text-transparent">
                        How Aqua Mate Works
                    </h2>
                    <p className="text-lg text-base-content/70">
                        Three simple steps to transform your pond into a smart, data-driven aquaculture system. No technical skills required.
                    </p>
                </div>

                {/* Steps Grid */}
                <div className="relative grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-16">

                    {/* Desktop Connecting Line (Hidden on mobile) */}
                    <div className="hidden md:block absolute top-1/4 left-[10%] right-[10%] h-1 bg-linear-to-r from-blue-100 via-purple-100 to-emerald-100 -z-10 rounded-full translate-y-2"></div>

                    {steps.map((step) => (
                        <div
                            key={step.id}
                            className="group relative bg-base-100 rounded-3xl p-8 border border-base-200 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
                        >
                            {/* Vibrant Icon Box */}
                            <div className={`w-20 h-20 mx-auto rounded-2xl bg-linear-to-br ${step.gradient} shadow-lg ${step.shadow} flex items-center justify-center mb-8 transform group-hover:scale-110 transition-transform duration-300`}>
                                {step.icon}
                            </div>

                            {/* Step Number Badge */}
                            <div className="absolute -top-4 -right-4 w-10 h-10 bg-base-100 border-2 border-base-200 rounded-full flex items-center justify-center font-bold text-lg text-base-content/50 shadow-sm">
                                {step.id}
                            </div>

                            {/* Text Content */}
                            <div className="text-center">
                                <h3 className="text-2xl font-bold mb-3 text-base-content group-hover:text-primary transition-colors duration-300">
                                    {step.title}
                                </h3>
                                <p className="text-base-content/70 leading-relaxed">
                                    {step.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default HowItWorks;