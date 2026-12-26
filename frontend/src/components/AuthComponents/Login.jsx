import React, { useContext } from "react";
import { FcGoogle } from "react-icons/fc";
import { Link, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../../provider/AuthProvider";
import { showSuccess, showConfirm } from "../../utilities/swal";

const Login = () => {
    const { setUser, loginExistingUser, signInWithGoogle } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();

    // track previous route (if any) or fallback to dashboard
    const from = location.state?.from?.pathname || "/user/dashboard";

    const handleLogin = (e) => {
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;

        loginExistingUser(email, password)
            .then(res => {
                const user = res.user;
                setUser(user);

                // ✅ SweetAlert2 toast success
                showSuccess("Login Successful", "Redirecting to your dashboard...");

                // navigate to previous route or dashboard
                navigate(from, { replace: true });
            })
            .catch(err => {
                // ❌ SweetAlert2 error toast
                showConfirm("Login Failed", err.message, "Try Again");
                console.error(err.message);
            });
    };

    const handleGoogleSignIn = (e) => {
        e.preventDefault();
        signInWithGoogle()
            .then(res => {
                const user = res.user;
                setUser(user);

                // ✅ SweetAlert2 toast success
                showSuccess("Login Successful", "Redirecting to your dashboard...");

                // navigate to previous route or dashboard
                navigate(from, { replace: true });
            })
            .catch(err => {
                // ❌ SweetAlert2 error toast
                showConfirm("Login Failed", err.message, "Try Again");
                console.error(err.message);
            });
    };

    return (
        <section className="hero min-h-screen bg-base-200">
            <div className="hero-content flex-col lg:flex-row-reverse gap-12">

                {/* --- Text Section --- */}
                <div className="text-center lg:text-left max-w-md">
                    <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-linear-to-r from-emerald-500 to-teal-500">
                        Login Now!
                    </h1>
                    <p className="py-6 text-base-content/70">
                        Access your Aqua Mate dashboard, manage your profile, and monitor
                        water reports with instant alerts. Stay connected to your farm’s
                        health anytime, anywhere.
                    </p>
                </div>

                {/* --- Form Section --- */}
                <div className="card bg-base-100 w-full max-w-sm shadow-2xl border border-teal-600 rounded-2xl">
                    <div className="card-body space-y-4">
                        <form className="space-y-4" onSubmit={handleLogin}>
                            {/* Email */}
                            <div>
                                <label className="label font-medium text-teal-600">Email</label>
                                <input name="email"
                                    type="email"
                                    className="input input-bordered w-full rounded-lg focus:ring-2 focus:ring-emerald-400"
                                    placeholder="Enter your email"
                                    required
                                />
                            </div>

                            {/* Password */}
                            <div>
                                <label className="label font-medium text-teal-600">Password</label>
                                <input name="password"
                                    type="password"
                                    className="input input-bordered w-full rounded-lg focus:ring-2 focus:ring-emerald-400"
                                    placeholder="Enter your password"
                                    required
                                />
                            </div>

                            {/* Forgot password */}
                            <div className="text-right">
                                <a className="link link-hover text-sm text-teal-600 hover:text-emerald-500">
                                    Forgot password?
                                </a>
                            </div>

                            {/* Login button */}
                            <button
                                type="submit"
                                className="btn w-full btn-outline border-teal-600 text-teal-600 hover:bg-teal-600 hover:text-white rounded-xl font-semibold transition-all duration-300 shadow-sm"
                            >
                                Login
                            </button>

                            {/* Google login button */}
                            <button
                                onClick={handleGoogleSignIn}
                                type="button"
                                className="btn w-full btn-outline border-teal-600 hover:text-teal-600 hover:bg-base-100 bg-teal-600 text-white rounded-xl font-semibold transition-all duration-300 shadow-sm"
                            >
                                <span><FcGoogle /></span>
                                Login With Google
                            </button>

                            {/* Register link */}
                            <p className="text-center text-sm text-gray-400 mt-4">
                                New to Aqua Mate?{" "}
                                <Link
                                    to="/auth/register"
                                    className="font-semibold text-teal-600 hover:text-emerald-500"
                                >
                                    Register
                                </Link>
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Login;
