import React, { use } from 'react';
import SDGAlignment from '../SDGAlignment/SDGAlignment';
import { Globe } from 'lucide-react';


const SDGAlignments = ({ SDGAlignmentProimise }) => {

    const SDGData = use(SDGAlignmentProimise);
    return (
        < section className="py-20 bg-base-100" id="impact-sdg" >
            <div className="container mx-auto px-6 lg:px-12">

                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <div className="inline-flex px-4 py-1.5 bg-blue-50 text-blue-600 font-bold rounded-full text-sm mb-4 border border-blue-100 tracking-wide inter items-center gap-1">
                        <Globe></Globe> Global Impact
                    </div>
                    <h2 className="text-3xl lg:text-5xl font-extrabold text-base-content mb-6 raleway">
                        Aligned with the <br className="hidden lg:block" />
                        <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-cyan-500 space">
                            UN Sustainable Development Goals
                        </span>
                    </h2>
                    <p className="text-lg text-base-content/70 raleway">
                        Aqua Mate is more than just a tech product; it's a commitment to building a sustainable, profitable, and secure future for Bangladesh's aquaculture sector.
                    </p>
                </div>

                {/* SDG Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {
                        SDGData.map(sdg => <SDGAlignment sdg={sdg} key={sdg.sdgNumber}></SDGAlignment>)
                    }
                </div>

            </div>
        </section >
    );
};

export default SDGAlignments;