import React from 'react';
import { PhoneCall } from 'lucide-react';
import { useLanguage } from '../../provider/LanguageProvider';

const ContactUs = () => {
    const { t } = useLanguage();

    return (
        <section className="py-20 bg-base-200" id="contact">
            <div className="container mx-auto px-6 lg:px-12">
                <div className="bg-success/5 rounded-[3rem] p-8 lg:p-14 border border-primary/10 flex flex-col lg:flex-row gap-12 items-center shadow-sm">
                    <div className="lg:w-1/2">
                        <h2 className="text-3xl lg:text-4xl font-extrabold mb-4 text-transparent bg-clip-text bg-linear-to-r from-emerald-600 to-teal-500 raleway ">
                            {t('contact.title')} <br />
                        </h2>
                        <span className="text-3xl lg:text-4xl space font-bold">{t('contact.subtitle')}</span>
                        <p className="text-lg text-base-content/70 mb-8 mt-8 raleway">
                            {t('contact.description')}
                        </p>

                        <div className="flex flex-col gap-4">
                            <div className="flex items-center gap-4 bg-base-100 p-4 rounded-2xl shadow-sm w-max border border-base-200 inter">
                                <PhoneCall className="text-success" size={24} />
                                <div>
                                    <p className="text-sm text-base-content/50 font-medium">{t('contact.helplineLabel')}</p>
                                    <p className="font-bold text-lg">{t('contact.helplineNumber')}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="lg:w-1/2 w-full inter">
                        <div className="bg-base-100 p-8 rounded-3xl shadow-xl border border-base-200">
                            <h3 className="text-xl font-bold mb-6">{t('contact.formTitle')}</h3>
                            <form>
                                <fieldset className="fieldset space-y-4">
                                    <label className="label">{t('contact.emailLabel')}</label>
                                    <input type="text" className="input w-full" placeholder={t('contact.namePlaceholder')} />
                                    <label className="label">{t('contact.phoneLabel')}</label>
                                    <input type="text" className="input w-full" placeholder={t('contact.phonePlaceholder')} />
                                    <button className="btn btn-outline border-teal-600 hover:text-teal-600 hover:bg-base-100 bg-teal-600 text-white rounded-xl font-semibold transition-all duration-300 shadow-sm btn-lg">
                                        {t('contact.button')}
                                    </button>
                                </fieldset>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactUs;
