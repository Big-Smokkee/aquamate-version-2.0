import { useContext, useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { Link, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../../provider/AuthProvider";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { showSuccess, showConfirm } from "../../utilities/swal";
const Register = () => {
    const { setUser, signUpNewUser, signInWithGoogle, updateUserProfile } = useContext(AuthContext);
    const [error, setError] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    // track previous route or fallback
    const from = location.state?.from?.pathname || "/user/dashboard";

    const [showPassword, setShowPassword] = useState(false);

    const handleRegister = (e) => {
        e.preventDefault();

        const name = e.target.name.value;
        const email = e.target.email.value;
        const photoURL = e.target.photoURL.value;
        const password = e.target.password.value;
        const phone = e.target.phone.value;
        const locationVal = e.target.location.value;
        const firm = e.target.firm.value;

        // Regex: at least 1 uppercase, 1 lowercase, min length 6
        const passwordRegex = /^(?=.*[A-Z])(?=.*[a-z]).{6,}$/;
        if (!passwordRegex.test(password)) {
            setError(true);
            showConfirm("Weak Password", "Password must contain uppercase, lowercase and be at least 6 characters.", "Try Again");
            return;
        }
        setError(false);

        const userProfileUpdateObject = { name, photoURL };

        signUpNewUser(email, password)
            .then(res1 => {
                updateUserProfile(userProfileUpdateObject)
                    .then(() => {
                        const mongoUser = {
                            firebaseUid: res1.user.uid,
                            fullName: name,
                            email: email,
                            phone: phone,
                            location: locationVal,
                            pondName: firm
                        };

                        fetch(`${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/users/register`, {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify(mongoUser),
                        })
                            .then(res => res.json())
                            .then(data => {
                                if (data.success) {
                                    showSuccess("Registration Successful", "Database sync completed!");
                                    setUser(res1.user);
                                    navigate(from, { replace: true });
                                } else {
                                    showConfirm("Backend Error", data.message, "Retry");
                                }
                            })
                            .catch(err => {
                                console.error("MongoDB Sync Error:", err);
                                showConfirm("Sync Failed", "Auth successful, but failed to sync with Database.", "Continue");
                                setUser(res1.user);
                                navigate(from, { replace: true });
                            });
                    })
                    .catch(err => {
                        showConfirm("Profile Error", "There was a problem creating the user profile.", "Retry");
                        console.error(err);
                    });
            })
            .catch(err => {
                showConfirm("Registration Error", err.message, "Retry");
                console.error(err.message);
            });
    };

    const handleGoogleSignup = (e) => {
        e.preventDefault();
        signInWithGoogle()
            .then(res => {
                const user = res.user;

                const mongoUser = {
                    firebaseUid: user.uid,
                    fullName: user.displayName || "Aqua Mate Farmer",
                    email: user.email,
                    phone: user.phoneNumber || "",
                    location: "",
                    pondName: "My Tilapia Pond"
                };

                fetch(`${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/users/register`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(mongoUser),
                })
                    .then(res => res.json())
                    .then(data => {
                        if (data.success) {
                            showSuccess("Google Registration Successful", "Database sync completed!");
                            setUser(user);
                            navigate(from, { replace: true });
                        } else {
                            showConfirm("Sync Failed", data.message, "Retry");
                        }
                    })
                    .catch(err => {
                        console.error("Google MongoDB Sync Error:", err);
                        showConfirm("Sync Failed", "Google login successful, but failed to sync database.", "Continue");
                        setUser(user);
                        navigate(from, { replace: true });
                    });
            })
            .catch(err => {
                showConfirm("Google Registration Error", err.message, "Retry");
                console.error(err.message);
            });
    };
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
                        <form className="grid grid-cols-1 md:grid-cols-2 gap-4" onSubmit={handleRegister}>
                            {/* Full Name */}
                            <div>
                                <label className="label font-medium text-teal-600">Full Name</label>
                                <input type="text" className="input input-bordered w-full" placeholder="Your name" name="name" />
                            </div>

                            {/* Email */}
                            <div>
                                <label className="label font-medium text-teal-600">Email</label>
                                <input type="email" className="input input-bordered w-full" placeholder="Email" name="email" />
                            </div>

                            {/* Password */}
                            <div className="relative w-full">
                                <label className="label font-medium text-teal-600">Password</label>
                                <input
                                    type={showPassword ? "text" : "password"}
                                    className="input w-full pr-10  border  text-white placeholder-gray-400 rounded-lg"
                                    placeholder="Password"
                                    name="password"
                                />
                                <span
                                    className="absolute inset-y-0 right-3 top-5 flex items-center cursor-pointer text-white hover:text-teal-600 transition-colors placeholder-gray-400"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
                                </span>
                            </div>

                            {/* Phone */}
                            <div>
                                <label className="label font-medium text-teal-600">Phone</label>
                                <input type="tel" className="input input-bordered w-full" placeholder="Phone number" name="phone" />
                            </div>

                            {/* Profile Picture URL */}
                            <div>
                                <label className="label font-medium text-teal-600">Profile Picture</label>
                                <input type="text" className="input input-bordered w-full" placeholder="Image URL" name="photoURL" />
                            </div>

                            {/* Farm/Pond Name */}
                            <div>
                                <label className="label font-medium text-teal-600">Farm/Pond</label>
                                <input type="text" className="input input-bordered w-full" placeholder="Farm name" name="firm" />
                            </div>

                            {/* Location */}
                            <div>
                                <label className="label font-medium text-teal-600">Location</label>
                                <input type="text" className="input input-bordered w-full" placeholder="District/Upazila" name="location" />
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
                                    onClick={handleGoogleSignup}
                                >
                                    <FcGoogle size={20} />
                                    Register with Google
                                </button>
                            </div>
                            {/* Error message */}
                            {error && (
                                <div className="md:col-span-2 text-center">
                                    <small className="text-red-600 font-semibold transition-all duration-300 shadow-sm block w-full">
                                        Password must have uppercase, lowercase, and be at least 6 characters long.
                                    </small>
                                </div>
                            )}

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
