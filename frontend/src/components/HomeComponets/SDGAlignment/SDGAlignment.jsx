import { useLanguage } from '../../../provider/LanguageProvider';

const SDGAlignment = ({ sdg }) => {
    const { lang } = useLanguage();

    return (
        <div
            className="group relative bg-base-100 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-base-200 overflow-hidden flex flex-col h-full hover:-translate-y-1"
        >
            {/* Colored Top Bar */}
            <div
                className="h-2 w-full transition-all duration-300"
                style={{ backgroundColor: sdg.colorCode }}
            ></div>

            <div className="p-6 sm:p-8 grow flex flex-col">
                {/* Number & Icon Header */}
                <div className="flex flex-col justify-between items-start mb-6 gap-2">
                    <div
                        className="text-4xl font-black opacity-60 transition-opacity duration-300 group-hover:opacity-40 inter"
                        style={{ color: sdg.colorCode }}
                    >
                        {sdg.sdgNumber < 10 ? `0${sdg.sdgNumber}` : sdg.sdgNumber}
                    </div>
                    <div
                        className="p-3 rounded-xl shadow-lg transition-transform duration-300 group-hover:scale-110"
                        style={{ backgroundColor: `${sdg.colorCode}15`, color: sdg.colorCode }}
                    >
                        <img src={sdg.iconName} alt="sdg icon" />
                    </div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-base-content mb-3 group-hover:text-transparent transition-colors space bg-clip-text bg-linear-to-r from-blue-600 to-cyan-500">
                    {lang === 'bn' ? sdg.title_bn || sdg.title : sdg.title}
                </h3>
                <p className="text-base-content/70 text-sm leading-relaxed grow raleway">
                    {lang === 'bn' ? sdg.impact_bn || sdg.impact : sdg.impact}
                </p>

                {/* Subtle bottom border effect on hover */}
                <div
                    className="absolute bottom-0 left-0 h-1 w-0 group-hover:w-full transition-all duration-500 ease-in-out"
                    style={{ backgroundColor: sdg.colorCode }}
                ></div>
            </div>
        </div>
    );
};

export default SDGAlignment;
