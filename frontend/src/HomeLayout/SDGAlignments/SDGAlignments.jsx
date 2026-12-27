import SDGAlignment from '../../components/HomeComponets/SDGAlignment/SDGAlignment';
import { Globe } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import { useLanguage } from '../../provider/LanguageProvider';

const SDGAlignments = () => {
    const { t } = useLanguage();
    const SDGData = useLoaderData();
    const [sdgData, setSdgData] = useState(SDGData || []);

    useEffect(() => {
        if (!SDGData || SDGData.length === 0) {
            fetch('/SDG.json')
                .then(res => res.json())
                .then(data => setSdgData(data))
                .catch(err => console.error("Error fetching featureData:", err));
        } else {
            setSdgData(SDGData);
        }
    }, [SDGData]);

    return (
        <section className="py-20 bg-base-100" id="impact-sdg">
            <div className="container mx-auto px-6 lg:px-12">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 w-max text-sm font-semibold">
                        <Globe></Globe> {t('sdg.badge')}
                    </div>
                    <h2 className="text-3xl lg:text-5xl font-extrabold text-base-content mb-6 raleway">
                        {t('sdg.titleLine1')} <br className="hidden lg:block" />
                        <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-500 to-teal-500 text-3xl md:text-5xl font-extrabold leading-tight raleway">
                            {t('sdg.titleLine2')}
                        </span>
                    </h2>
                    <p className="text-lg text-base-content/70 inter">
                        {t('sdg.description')}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {
                        sdgData.map(sdg => <SDGAlignment sdg={sdg} key={sdg.sdgNumber}></SDGAlignment>)
                    }
                </div>
            </div>
        </section>
    );
};

export default SDGAlignments;
