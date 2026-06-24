import React, { use } from "react";
import { FcGoogle } from "react-icons/fc";
// import { Link, useLocation, useNavigate } from "react-router";
import { Link } from "react-router";
import { AuthContext } from "../../provider/AuthProvider";
import toast from "react-hot-toast";

const Login = () => {
    const { setUser, loginExistingUser, signInWithGoogle } = use(AuthContext);
    // console.log(user);
    // const location = useLocation();
    // console.log(location);
    // const navigate = useNavigate();
    // const handleNavigation = () => {
    //     navigate(`${location.state ? location.state : "/"}`)
    // }
    // const [email, setEmail] = useState("");
    // const [showPassword, setShowPassword] = useState(false);
    const handleLogin = (e) => {
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;
        console.log("sad");
        loginExistingUser(email, password)
            .then(res => {
                const user = res.user
                toast("Login Successful!");
                setUser(user);
                // handleNavigation();
            })
            .catch(err => {
                toast("Invalid Credintial");
                console.log(err.message);
            })
    }

    const handleGoogleSignIn = (e) => {
        e.preventDefault();
        console.log("submitted");
        signInWithGoogle()
            .then(res => {
                const user = res.user;
                toast("Login Successful!");
                // console.log(user);
                setUser(user);
                // handleNavigation();
            })
            .catch(err => {
                toast("Invalid Credintial");
                console.log(err.message);
            })
    }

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
                                />
                            </div>

                            {/* Password */}
                            <div>
                                <label className="label font-medium text-teal-600">Password</label>
                                <input name="password"
                                    type="password"
                                    className="input input-bordered w-full rounded-lg focus:ring-2 focus:ring-emerald-400"
                                    placeholder="Enter your password"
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
                                className="btn w-full btn-outline border-teal-600 text-teal-600 hover:bg-teal-600 hover:text-white rounded-xl font-semibold transition-all duration-300 shadow-sm"
                            >
                                Login
                            </button>
                            {/* googel login button  */}
                            <button onClick={handleGoogleSignIn}
                                className="btn w-full btn-outline border-teal-600 hover:text-teal-600 hover:bg-base-100 bg-teal-600 text-white rounded-xl font-semibold transition-all duration-300 shadow-sm"
                            >
                                <span><FcGoogle></FcGoogle></span>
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
