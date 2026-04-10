import React, { use } from 'react';

import Feature from '../Feature/Feature';
import { Shield } from 'lucide-react';

const Features = ({ featurePromise }) => {
    const featureData = use(featurePromise);
    console.log(featureData);
    return (
        <section className="py-24 bg-base-100 relative overflow-hidden" id="features">
            {/* Eye-catching Animated Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-linear-to-br from-blue-400/10 to-transparent blur-[100px] animate-pulse"></div>
                <div className="absolute top-[60%] -right-[10%] w-[40%] h-[60%] rounded-full bg-linear-to-tl from-emerald-400/10 to-transparent blur-[100px]"></div>
            </div>

            <div className="container mx-auto px-6 lg:px-12 relative z-10">

                {/* Section Header */}
                <div className="text-center max-w-2xl mx-auto mb-16">

                    <div className="inline-flex px-4 py-1.5 bg-blue-50 text-blue-600 font-bold rounded-full text-sm mb-4 border border-blue-100 tracking-wide inter items-center gap-1">
                        <Shield></Shield> Core Capabilities
                    </div>
                    <h2 className="text-3xl lg:text-5xl font-extrabold  mb-4 space text-transparent bg-clip-text bg-linear-to-r from-blue-500 to-teal-500">
                        Everything you need. <br /> Nothing you don't.
                    </h2>
                    <p className="text-lg text-base-content/70 inter">
                        Engineered specifically to solve the real-world problems of smallholder aquaculture. Powerful IoT technology, simplified for everyday use.
                    </p>
                </div>

                {/* Features Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
                    {
                        featureData.map(feature => <Feature feature={feature} key={feature.id}></Feature>)
                    }
                </div>

            </div>
        </section>
    );
};

export default Features;