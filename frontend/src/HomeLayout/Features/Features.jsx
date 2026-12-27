import Feature from '../../components/HomeComponets/Feature/Feature';
import { Shield } from 'lucide-react';
import { useLoaderData } from 'react-router';
import { useState, useEffect } from 'react';
import { useLanguage } from '../../provider/LanguageProvider';

const Features = () => {
    const { lang, t } = useLanguage();
    const loaderData = useLoaderData();
    const [featureData, setFeatureData] = useState(loaderData || []);

    // 🎯 Landing Page Fallback Fetching
    useEffect(() => {
        if (!loaderData || loaderData.length === 0) {
            fetch('/featureData.json')
                .then(res => res.json())
                .then(data => setFeatureData(data))
                .catch(err => console.error("Error fetching featureData:", err));
        } else {
            setFeatureData(loaderData);
        }
    }, [loaderData]); // ⬅️ removed setFeatureData from deps

    return (
        <section className="py-24 bg-base-200 relative overflow-hidden" id="features">

            <div className="container mx-auto px-6 lg:px-12 relative z-10">

                {/* Section Header */}
                <div className="text-center max-w-2xl mx-auto mb-16">

                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 w-max text-sm font-semibold">
                        <Shield></Shield> {t('features.badge')}
                    </div>
                    <h2 className="text-transparent bg-clip-text bg-linear-to-r from-emerald-500 to-teal-500 text-3xl md:text-5xl font-extrabold leading-tight raleway">
                        {t('features.titleLine1')} <br /> {t('features.titleLine2')}
                    </h2>
                    <p className="text-lg text-base-content/70 inter">
                        {t('features.description')}
                    </p>
                </div>

                {/* Features Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
                    {
                        featureData && featureData.map(feature => <Feature feature={feature} key={feature.id}></Feature>)
                    }
                </div>

            </div>
        </section>
    );
};

export default Features;