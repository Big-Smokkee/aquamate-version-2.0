import { Cpu, Wifi, MessageSquareText, BicepsFlexed } from 'lucide-react';
import HowItWork from '../../components/HomeComponets/HowItWork/HowItWork';
import { useLoaderData } from 'react-router';
import { useState, useEffect } from 'react';
import { useLanguage } from '../../provider/LanguageProvider';

const HowItWorks = () => {
    const { t } = useLanguage();
    const loaderSteps = useLoaderData();
    const [steps, setSteps] = useState(loaderSteps || []);

    useEffect(() => {
        if (!loaderSteps || loaderSteps.length === 0) {
            fetch('/workingProcedure.json')
                .then(res => res.json())
                .then(data => setSteps(data))
                .catch(err => console.error("Error fetching workingProcedure:", err));
        } else {
            setSteps(loaderSteps);
        }
    }, [loaderSteps]);

    return (
        <section className="py-20 bg-base-100 relative overflow-hidden" id="how-it-works">
            <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl -z-10"></div>
            <div className="absolute bottom-10 right-10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl -z-10"></div>

            <div className="container mx-auto px-6 lg:px-12 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <div className="inline-flex px-4 py-1.5 bg-emerald-100 text-emerald-800 font-bold rounded-full text-sm mb-4 border border-blue-100 tracking-wide inter items-center gap-1">
                        <BicepsFlexed /> {t('howItWorks.badge')}
                    </div>

                    <h2 className="text-5xl font-extrabold mb-4 text-transparent bg-clip-text bg-linear-to-r from-emerald-500 to-teal-500 space">
                        {t('howItWorks.title')}
                    </h2>
                    <p className="text-lg text-base-content/70 space">
                        {t('howItWorks.description')}
                    </p>
                </div>

                <div className="relative grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-16">
                    <div className="hidden md:block absolute top-1/4 left-[10%] right-[10%] h-1 bg-linear-to-r from-blue-100 via-purple-100 to-emerald-100 -z-10 rounded-full translate-y-2"></div>
                    {
                        steps && steps.map(step => <HowItWork step={step} key={step.id}></HowItWork>)
                    }
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
