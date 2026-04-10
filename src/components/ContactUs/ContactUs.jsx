import React from 'react';
import { PhoneCall, MapPin, Send } from 'lucide-react';

const ContactUs = () => {
    return (
        <section className="py-20 bg-base-100" id="contact">
            <div className="container mx-auto px-6 lg:px-12">
                <div className="bg-primary/5 rounded-[3rem] p-8 lg:p-14 border border-primary/10 flex flex-col lg:flex-row gap-12 items-center shadow-sm">

                    {/* Text Info */}
                    <div className="lg:w-1/2">

                        <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-cyan-500 space">
                            Need Help Setting Up? <br />
                        </h2>
                        <span className="text-3xl lg:text-4xl space  font-bold">Let's Talk.</span>
                        <p className="text-lg text-base-content/70 mb-8 mt-8 raleway">
                            Leave your number below and our aquaculture experts will call you back to discuss how Aqua Mate can protect your pond.
                        </p>

                        <div className="flex flex-col gap-4">
                            <div className="flex items-center gap-4 bg-base-100 p-4 rounded-2xl shadow-sm w-max border border-base-200 inter">
                                <PhoneCall className="text-primary" size={24} />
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
                            <form className="space-y-4">
                                <div className="form-control">
                                    <input type="text" placeholder="Your Name" className="input input-bordered w-full focus:border-primary" />
                                </div>
                                <div className="form-control">
                                    <label className="input-group">
                                        <span className="bg-base-200 font-semibold">+880</span>
                                        <input type="tel" placeholder="Phone Number" className="input input-bordered w-full focus:border-primary" />
                                    </label>
                                </div>
                                <div className="form-control mt-6">
                                    <button className="btn btn-primary w-full shadow-lg shadow-primary/30 flex items-center gap-2">
                                        Call Me Back
                                        <Send size={18} />
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default ContactUs;