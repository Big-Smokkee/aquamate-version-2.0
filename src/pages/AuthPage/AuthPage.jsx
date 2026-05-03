import React, { useState } from 'react';
import { Waves, Phone, Lock, User, MapPin, Maximize, ArrowRight } from 'lucide-react';

const AuthPage = () => {
    const [isLogin, setIsLogin] = useState(true);

    return (

        <body>

            <div>
                {/* {
                    isLogin === true && <h2>Welcome Back!</h2>
                }
                {

                    isLogin === false && <h2>Welcome Back!</h2>
                } */}
            </div>
            <div className="min-h-screen bg-base-200 flex items-center justify-center p-4 md:p-20">


                <div className="max-w-5xl w-full bg-base-100 rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col lg:flex-row border border-base-300">

                    {/* Left Side: Branding / Image Area */}
                    <div className="lg:w-5/12 bg-primary p-12 text-primary-content flex flex-col justify-between relative overflow-hidden hidden lg:flex">
                        {/* Background Decorative Rings */}
                        <div className="absolute -top-24 -left-24 w-72 h-72 border-40px border-white/10 rounded-full"></div>
                        <div className="absolute -bottom-24 -right-24 w-72 h-72 border-40px border-white/10 rounded-full"></div>

                        <div className="relative z-10">
                            <a href="/" className="flex items-center gap-2 text-3xl mb-12">
                                <div className="p-2 bg-white text-primary rounded-lg shadow-md">
                                    <Waves size={32} />
                                </div>
                                <span className="font-extrabold tracking-tight">Aqua Mate</span>
                            </a>
                            <h1 className="text-4xl font-bold leading-tight mb-6">
                                Protect your harvest. <br /> Monitor 24/7.
                            </h1>
                            <p className="text-primary-content/80 text-lg">
                                Join thousands of smart farmers reducing mortality rates to 9% with real-time IoT water monitoring.
                            </p>
                        </div>

                        <div className="relative z-10">
                            <div className="bg-black/20 backdrop-blur-sm p-6 rounded-2xl border border-white/20">
                                <p className="font-medium">"Since using Aqua Mate, I haven't lost a single batch to sudden oxygen drops."</p>
                                <div className="mt-4 flex items-center gap-3">
                                    <div className="w-10 h-10 bg-white/30 rounded-full flex items-center justify-center font-bold">R</div>
                                    <div>
                                        <p className="text-sm font-bold">Rahim Uddin</p>
                                        <p className="text-xs text-white/70">Commercial Hatchery Owner</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Side: Auth Forms */}
                    <div className="lg:w-7/12 p-8 sm:p-12 lg:p-16 w-full relative">

                        {/* Mobile Logo (Visible only on small screens) */}
                        <div className="flex lg:hidden items-center gap-2 text-2xl mb-8 text-primary justify-center">
                            <Waves size={28} />
                            <span className="font-extrabold text-base-content">Aqua Mate</span>
                        </div>

                        <div className="max-w-md mx-auto">
                            {/* Toggle Switch */}
                            <div className="bg-base-200 p-1 rounded-xl flex items-center mb-8 shadow-inner">
                                <button
                                    onClick={() => setIsLogin(true)}
                                    className={`flex-1 py-3 text-sm font-bold rounded-lg transition-all ${isLogin ? 'bg-base-100 shadow-md text-primary' : 'text-base-content/50 hover:text-base-content'}`}
                                >
                                    Log In
                                </button>
                                <button
                                    onClick={() => {
                                        setIsLogin(false)
                                    }}
                                    className={`flex-1 py-3 text-sm font-bold rounded-lg transition-all ${!isLogin ? 'bg-base-100 shadow-md text-primary' : 'text-base-content/50 hover:text-base-content'}`}
                                >
                                    Sign Up
                                </button>
                            </div>

                            <h2 className="text-3xl font-bold mb-2">
                                {isLogin ? 'Welcome Back' : 'Create an Account'}
                            </h2>
                            <p className="text-base-content/60 mb-8">
                                {isLogin ? 'Enter your phone number and PIN to access your dashboard.' : 'Enter your details below to start monitoring your pond.'}
                            </p>

                            {/* FORM START */}
                            <form className="space-y-5">

                                {/* Fields only for Sign Up */}
                                {!isLogin && (
                                    <>
                                        <div className="form-control relative">
                                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-base-content/40">
                                                <User size={18} />
                                            </div>
                                            <input type="text" placeholder="Full Name" className="input input-bordered w-full pl-11 focus:border-primary bg-base-100" required />
                                        </div>

                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="form-control relative">
                                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-base-content/40">
                                                    <MapPin size={18} />
                                                </div>
                                                <select className="select select-bordered w-full pl-11 focus:border-primary font-normal bg-base-100" defaultValue="" required>
                                                    <option value="" disabled>Select District</option>
                                                    <option value="dhaka">Dhaka</option>
                                                    <option value="cumilla">Cumilla</option>
                                                    <option value="chattogram">Chattogram</option>
                                                    <option value="khulna">Khulna</option>
                                                    <option value="sylhet">Sylhet</option>
                                                    <option value="other">Other</option>
                                                </select>
                                            </div>

                                            <div className="form-control relative">
                                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-base-content/40">
                                                    <Maximize size={18} />
                                                </div>
                                                <input type="number" placeholder="Pond Size (Decimal)" className="input input-bordered w-full pl-11 focus:border-primary bg-base-100" />
                                            </div>
                                        </div>
                                    </>
                                )}

                                {/* Universal Fields (Phone & PIN) */}
                                <div className="form-control">
                                    <label className="input-group">
                                        <span className="bg-base-200 border border-base-300 border-r-0 font-semibold px-4 flex items-center gap-2">
                                            <Phone size={16} className="text-base-content/60" />
                                            +880
                                        </span>
                                        <input type="tel" placeholder="1XXXXXXXXX" className="input input-bordered w-full focus:border-primary bg-base-100" required />
                                    </label>
                                </div>

                                <div className="form-control relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-base-content/40">
                                        <Lock size={18} />
                                    </div>
                                    <input type="password" placeholder={isLogin ? "Enter 4-Digit PIN" : "Create 4-Digit PIN"} className="input input-bordered w-full pl-11 focus:border-primary bg-base-100" required maxLength="4" />
                                    {isLogin && (
                                        <label className="label pb-0">
                                            <a href="#" className="label-text-alt text-primary font-medium hover:underline">Forgot PIN?</a>
                                        </label>
                                    )}
                                </div>

                                <button className="btn btn-primary w-full mt-6 shadow-lg shadow-primary/30 text-lg h-12 rounded-xl group">
                                    {isLogin ? 'Login to Dashboard' : 'Complete Registration'}
                                    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                                </button>

                            </form>
                        </div>

                    </div>
                </div>
            </div >
        </body>
    );
};

export default AuthPage;