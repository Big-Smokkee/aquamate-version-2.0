import React from 'react';
import { Activity, ShieldCheck, Droplets, ArrowRight } from 'lucide-react';
import aquaMateImg from '../../assets/demo-aquamate.jpeg'
import { useLanguage } from '../../provider/LanguageProvider';
const Hero = () => {
    const { t } = useLanguage();
    return (
        <section className="bg-base-100 text-base-content py-16 lg:py-24 overflow-hidden">
            <div className="container mx-auto px-6 lg:px-12 flex flex-col lg:flex-row items-center gap-12">

                {/* Left Content Area */}
                <div className="lg:w-1/2 flex flex-col gap-6 z-10">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 w-max text-sm font-semibold">
                        <Activity size={16} />
                        <span className='inter'>{t('hero.badge')}</span>
                    </div>

                    <h1 className="text-4xl lg:text-6xl font-bold leading-tight space">
                        {t('hero.titleLine1')} <br />
                        <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-500 to-teal-500">{t('hero.titleLine2')}</span>
                    </h1>

                    <p className="text-lg text-base-content/80 max-w-lg inter">
                        {t('hero.description')}
                    </p>

                    {/* Call to Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 mt-4">
                        <button className="btn  btn-outline border-teal-600 hover:text-teal-600 hover:bg-base-100 bg-teal-600 text-white rounded-xl font-semibold transition-all duration-300 shadow-sm btn-lg">
                            {t('hero.primaryCta')}
                            <ArrowRight size={20} />
                        </button>
                        <button className="btn btn-lg btn-outline border-teal-600 text-teal-600  hover:border-teal-600 hover:text-white rounded-2xl raleway font-semibold transition-all duration-300 shadow-sm hover:bg-teal-600 ">
                            {t('hero.secondaryCta')}
                        </button>
                    </div>

                    {/* Trust Indicators */}
                    <div className="flex items-center gap-6 mt-8 pt-6 border-t border-base-300 raleway">
                        <div className="flex items-center gap-2">
                            <ShieldCheck className="text-success" size={24} />
                            <span className="text-sm font-medium">{t('hero.trustMortality')}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Droplets className="text-info" size={24} />
                            <span className="text-sm font-medium">{t('hero.trustTracking')}</span>
                        </div>
                    </div>
                </div>

                {/* Right Image/Mockup Area */}
                <div className="lg:w-1/2 relative">
                    {/* Decorative background shape */}
                    <div className="absolute top-0 right-0 w-[120%] h-[120%] bg-primary/10 rounded-full blur-3xl -z-10 translate-x-10 -translate-y-10"></div>

                    {/* Main Visual Placeholder */}
                    <div className="relative bg-base-200 border-4 border-base-300 rounded-3xl shadow-2xl p-2 z-10 aspect-4/3 flex items-center justify-center">
                        {/* Replace this div with an actual image of the ESP32 hardware or a farmer using the app */}
                        <div className="text-center">
                            <img src={aquaMateImg} alt="" className='rounded-2xl bg-cover' />
                        </div>

                        {/* Floating UI Element to show "Real-time" feel */}
                        <div className="absolute -bottom-6 -left-6 bg-base-100 p-4 rounded-xl shadow-xl flex items-center gap-4 animate-bounce border border-base-200">
                            <div className="w-3 h-3 rounded-full bg-error animate-ping"></div>
                            <div>
                                <p className="text-xs text-base-content/70">Pond 1 Alert</p>
                                <p className="font-bold text-sm text-error">Low Oxygen Detected</p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Hero;