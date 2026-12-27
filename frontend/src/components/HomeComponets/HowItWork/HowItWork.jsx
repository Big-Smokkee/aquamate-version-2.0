import React from 'react';
import { Cpu, Wifi, MessageSquareText } from 'lucide-react';
import { useLanguage } from '../../../provider/LanguageProvider';

const icons = {
    Cpu,
    Wifi,
    MessageSquareText
};

const HowItWork = ({ step }) => {
    const { lang } = useLanguage();
    const IconComponent = icons[step.icon];

    return (
        <div
            key={step.id}
            className="group relative bg-base-100 rounded-3xl p-8 border border-base-200 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
        >
            {/* Vibrant Icon Box */}
            <div className={`w-20 h-20 mx-auto rounded-2xl bg-linear-to-br ${step.gradient} shadow-lg ${step.shadow} flex items-center justify-center mb-8 transform group-hover:scale-110 transition-transform duration-300`}>
                {IconComponent && <IconComponent size={32} className="text-current" />}
            </div>

            {/* Step Number Badge */}
            <div className="absolute -top-4 -right-4 w-10 h-10 bg-base-100 border-2 border-base-200 rounded-full flex items-center justify-center font-bold text-lg text-base-content/50 shadow-sm inter">
                {step.id}
            </div>

            {/* Text Content */}
            <div className="text-center">
                <h3 className="text-2xl font-bold mb-3 text-base-content group-hover:text-transparent bg-clip-text bg-linear-to-r from-emerald-500 to-teal-500 transition-colors duration-300 raleway">
                    {lang === 'bn' ? step.title_bn || step.title : step.title}
                </h3>
                <p className="text-base-content/70 leading-relaxed inter">
                    {lang === 'bn' ? step.description_bn || step.description : step.description}
                </p>
            </div>
        </div>
    );
};

export default HowItWork;
