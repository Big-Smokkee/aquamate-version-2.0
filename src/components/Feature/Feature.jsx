import React from 'react';
import { Activity, BellRing, Smartphone, Droplet } from 'lucide-react';

// Map string names to actual Lucide components
const icons = {
    Activity,
    BellRing,
    Smartphone,
    Droplet,
};

const Feature = ({ feature }) => {
    // Pick the correct icon component based on the string
    const IconComponent = icons[feature.icon];

    return (
        <div className='bg-linear-to-tl from-emerald-400/10 to-transparent rounded-4xl'>
            <div
                key={feature.id}
                className={`group relative bg-base-100/80 backdrop-blur-sm p-8 rounded-4xl border-2 border-base-200 shadow-lg hover:shadow-2xl transition-all duration-500 ${feature.borderColor} hover:-translate-y-2`}
            >
                {/* Top Accent Line */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0 h-1 bg-linear-to-r from-transparent via-current to-transparent group-hover:w-1/2 transition-all duration-500"></div>

                <div className="flex flex-col sm:flex-row gap-6 items-center">
                    {/* Icon Container */}
                    <div
                        className={`p-4 rounded-2xl ${feature.bgColor} shrink-0 animate-bounce shadow-inner transition-colors duration-300`}
                    >
                        {IconComponent && <IconComponent size={32} className="text-current" />}
                    </div>

                    {/* Text Content */}
                    <div>
                        <h3 className="text-2xl font-bold text-base-content mb-3 group-hover:text-current transition-colors duration-300 manrope">
                            {feature.title}
                        </h3>
                        <p className="text-base-content/70 leading-relaxed font-medium inter">
                            {feature.description}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Feature;
