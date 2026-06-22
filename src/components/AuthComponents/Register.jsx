import React from "react";
import { FcGoogle } from "react-icons/fc";
import { Link } from "react-router";

const Register = () => {
    return (
        <section className="hero min-h-screen bg-base-200 px-4">
            <div className="hero-content flex-col lg:flex-row-reverse gap-12">

                {/* --- Text Section --- */}
                <div className="text-center lg:text-left max-w-md">
                    <h1 className="text-4xl lg:text-5xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-emerald-500 to-teal-500 leading-tight">
                        Register to Aqua Mate
                    </h1>
                    <p className="py-6 text-base-content/70">
                        Create your Aqua Mate account to access your dashboard, manage your
                        profile, monitor water reports, and receive instant alerts.
                    </p>
                </div>

                {/* --- Form Section --- */}
                <div className="card bg-base-100 w-full max-w-lg shadow-xl border border-teal-600 rounded-2xl">
                    <div className="card-body">
                        <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* Full Name */}
                            <div>
                                <label className="label font-medium text-teal-600">Full Name</label>
                                <input type="text" className="input input-bordered w-full" placeholder="Your name" />
                            </div>

                            {/* Email */}
                            <div>
                                <label className="label font-medium text-teal-600">Email</label>
                                <input type="email" className="input input-bordered w-full" placeholder="Email" />
                            </div>

                            {/* Password */}
                            <div>
                                <label className="label font-medium text-teal-600">Password</label>
                                <input type="password" className="input input-bordered w-full" placeholder="Password" />
                            </div>

                            {/* Phone */}
                            <div>
                                <label className="label font-medium text-teal-600">Phone</label>
                                <input type="tel" className="input input-bordered w-full" placeholder="Phone number" />
                            </div>

                            {/* Profile Picture URL */}
                            <div>
                                <label className="label font-medium text-teal-600">Profile Picture</label>
                                <input type="url" className="input input-bordered w-full" placeholder="Image URL" />
                            </div>

                            {/* Farm/Pond Name */}
                            <div>
                                <label className="label font-medium text-teal-600">Farm/Pond</label>
                                <input type="text" className="input input-bordered w-full" placeholder="Farm name" />
                            </div>

                            {/* Location */}
                            <div>
                                <label className="label font-medium text-teal-600">Location</label>
                                <input type="text" className="input input-bordered w-full" placeholder="District/Upazila" />
                            </div>

                            {/* Language Preference */}
                            <div>
                                <label className="label font-medium text-teal-600">Language</label>
                                <select className="select select-bordered w-full">
                                    <option value="EN">English</option>
                                    <option value="BN">বাংলা</option>
                                </select>
                            </div>

                            {/* Submit Button (full width row) */}
                            <div className="md:col-span-2 mt-4">
                                <button
                                    type="submit"
                                    className="btn w-full btn-outline border-teal-600 text-teal-600 hover:bg-teal-600 hover:text-white rounded-xl font-semibold transition-all duration-300 shadow-sm"
                                >
                                    Register
                                </button>
                            </div>

                            {/* Google Register button (separate row, not submit) */}
                            <div className="md:col-span-2">
                                <button
                                    type="button"
                                    className="btn w-full btn-outline border-teal-600 hover:text-teal-600 hover:bg-base-100 bg-teal-600 text-white rounded-xl font-semibold transition-all duration-300 shadow-sm"
                                    onClick={() => console.log("Google OAuth flow here")}
                                >
                                    <FcGoogle size={20} />
                                    Register with Google
                                </button>
                            </div>

                            {/* Already have account */}
                            <p className="md:col-span-2 text-center text-sm text-gray-400 mt-2">
                                Already have an account?{" "}
                                <Link to="/auth/login" className="font-semibold text-teal-600 hover:text-emerald-500 hover:link">
                                    Login
                                </Link>
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Register;
