import React from 'react';
import { PhoneCall, MapPin, Send } from 'lucide-react';

const ContactUs = () => {
    return (
        <section className="py-20 bg-base-100" id="contact">
            <div className="container mx-auto px-6 lg:px-12">
                <div className="bg-success/5 rounded-[3rem] p-8 lg:p-14 border border-primary/10 flex flex-col lg:flex-row gap-12 items-center shadow-sm">

                    {/* Text Info */}
                    <div className="lg:w-1/2">

                        <h2 className="text-3xl lg:text-4xl font-extrabold mb-4 text-transparent bg-clip-text bg-linear-to-r from-emerald-600 to-teal-500 raleway ">
                            Need Help Setting Up? <br />
                        </h2>
                        <span className="text-3xl lg:text-4xl space  font-bold">Let's Talk.</span>
                        <p className="text-lg text-base-content/70 mb-8 mt-8 raleway">
                            Leave your number below and our aquaculture experts will call you back to discuss how Aqua Mate can protect your pond.
                        </p>

                        <div className="flex flex-col gap-4">
                            <div className="flex items-center gap-4 bg-base-100 p-4 rounded-2xl shadow-sm w-max border border-base-200 inter">
                                <PhoneCall className="text-success" size={24} />
                                <div>
                                    <p className="text-sm text-base-content/50 font-medium">Direct Helpline</p>
                                    <p className="font-bold text-lg">+880 1XXX-XXXXXX</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Call-back Form */}
                    <div className="lg:w-1/2 w-full inter">
                        <div className="bg-base-100 p-8 rounded-3xl shadow-xl border border-base-200">
                            <h3 className="text-xl font-bold mb-6">Request a Callback</h3>
                            <form >
                                <fieldset className="fieldset space-y-4">
                                    <label className="label">Email</label>
                                    <input type="text" className="input w-full" placeholder="Name" />
                                    <label className="label">Phone number</label>
                                    <input type="text" className="input w-full" placeholder="Phone Number" />
                                    <button className="btn  btn-outline border-teal-600 hover:text-teal-600 hover:bg-base-100 bg-teal-600 text-white rounded-xl font-semibold transition-all duration-300 shadow-sm btn-lg">Email Us</button>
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