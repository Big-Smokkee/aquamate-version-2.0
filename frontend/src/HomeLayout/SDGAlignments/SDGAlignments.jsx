import SDGAlignment from '../../components/HomeComponets/SDGAlignment/SDGAlignment';
import { Globe } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';


const SDGAlignments = () => {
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
    }, [SDGData]); // ⬅️ removed setFeatureData from deps
    return (
        < section className="py-20 bg-base-100" id="impact-sdg" >
            <div className="container mx-auto px-6 lg:px-12">

                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 w-max text-sm font-semibold">
                        <Globe></Globe> Global Impact
                    </div>
                    <h2 className="text-3xl lg:text-5xl font-extrabold text-base-content mb-6 raleway">
                        Aligned with the <br className="hidden lg:block" />
                        <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-500 to-teal-500 text-3xl md:text-5xl font-extrabold leading-tight raleway">
                            UN Sustainable Development Goals
                        </span>
                    </h2>
                    <p className="text-lg text-base-content/70 inter">
                        Aqua Mate is more than just a tech product; it's a commitment to building a sustainable, profitable, and secure future for Bangladesh's aquaculture sector.
                    </p>
                </div>

                {/* SDG Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {
                        sdgData.map(sdg => <SDGAlignment sdg={sdg} key={sdg.sdgNumber}></SDGAlignment>)
                    }
                </div>

            </div>
        </section >
    );
};

export default SDGAlignments;