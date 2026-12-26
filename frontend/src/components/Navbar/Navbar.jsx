import React, { use, useState } from 'react';
import { Menu, Globe, LogIn } from 'lucide-react';
import aquaMateLogoNight from '../../assets/Aqua_Mate_Logo.png';
import { Link, NavLink, useNavigate, useLocation } from 'react-router';
import { AuthContext } from '../../provider/AuthProvider';
import toast from 'react-hot-toast';
import { FaUser } from 'react-icons/fa';
import Swal from 'sweetalert2';

const Navbar = () => {
    const { user, loading, logoutUser, setUser } = use(AuthContext);
    const [language, setLanguage] = useState('EN');
    const navigate = useNavigate();
    const location = useLocation();


    const handleLogout = () => {
        logoutUser()
            .then(() => {
                toast.success("Logout Successful");
                setUser(null);
            })
            .catch((err) => {
                toast.error("There was a problem when logging out");
                console.log(err);
            });
    };

    const toggleLanguage = () => {
        setLanguage(language === 'EN' ? 'BN' : 'EN');
    };

    const handleNavigateToLogin = () => {
        navigate('/auth/login');
    };

    // 🎯 Smart Smooth Scroll Handler
    const handleScrollToSection = (sectionId) => {
        if (location.pathname !== '/') {
            // হোম পেজে না থাকলে আগে হোম পেজে যাবে, তারপর সেকশনে স্ক্রোল করবে
            navigate('/', { replace: false });
            setTimeout(() => {
                const element = document.getElementById(sectionId);
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                }
            }, 100);
        } else {
            // ইতিমধ্যেই হোম পেজে থাকলে সরাসরি স্মুথ স্ক্রোল করবে
            const element = document.getElementById(sectionId);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }
    };

    const handleProfileClick = (e) => {
        if (!user) {
            e.preventDefault();
            Swal.fire({
                icon: 'warning',
                title: 'Authentication Required',
                text: 'Please login first to view and manage your profile.',
                background: '#1e293b',
                color: '#f8fafc',
                confirmButtonColor: '#0d9488',
                confirmButtonText: 'Go to Login'
            }).then((result) => {
                if (result.isConfirmed) {
                    navigate('/auth/login');
                }
            });
        }
    };

    const links = (
        <>
            <li>
                <button
                    onClick={() => handleScrollToSection('hero')}
                    className="hover:text-emerald-500 transition-colors bg-transparent border-none cursor-pointer"
                >
                    Home
                </button>
            </li>
            <li>
                <button
                    onClick={() => handleScrollToSection('features')}
                    className="hover:text-emerald-500 transition-colors bg-transparent border-none cursor-pointer"
                >
                    Features
                </button>
            </li>
            <li>
                <button
                    onClick={() => handleScrollToSection('how-it-works')}
                    className="hover:text-emerald-500 transition-colors bg-transparent border-none cursor-pointer"
                >
                    How it Works
                </button>
            </li>
            <li>
                <button
                    onClick={() => handleScrollToSection('impacts')}
                    className="hover:text-emerald-500 transition-colors bg-transparent border-none cursor-pointer"
                >
                    Impact
                </button>
            </li>
            <li>
                <NavLink
                    to={user ? "/user/dashboard" : "/user/profile"}
                    onClick={handleProfileClick}
                    className="hover:text-emerald-500 transition-colors"
                >
                    Profile
                </NavLink>
            </li>
        </>
    );

    return (
        <div className="navbar bg-base-100 shadow-sm sticky top-0 z-50 px-4 lg:px-12 inter">

            {/* --- Mobile Menu & Logo (Left) --- */}
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden -ml-3">
                        <Menu size={24} />
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-md dropdown-content mt-3 z-1 p-2 shadow-lg bg-base-100 rounded-box w-52 border border-base-200"
                    >
                        {links}
                    </ul>
                </div>

                {/* Brand Logo */}
                <NavLink to="/" className="hover:bg-transparent px-1 h-auto">
                    <img
                        src={aquaMateLogoNight}
                        alt="Aquamate Logo"
                        className="h-16 w-auto object-contain block"
                    />
                </NavLink>
            </div>

            {/* --- Desktop Links (Center) --- */}
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1 font-medium gap-1">
                    {links}
                </ul>
            </div>

            {/* --- Actions (Right) --- */}
            <div className="navbar-end flex gap-2 sm:gap-4 items-center">
                {/* Language Toggle */}
                <button
                    onClick={toggleLanguage}
                    className="btn btn-ghost btn-sm sm:btn-md flex items-center gap-1.5 px-2 cursor-pointer"
                    aria-label="Toggle Language"
                >
                    <Globe size={18} className="text-base-content/70" />
                    <span className="font-semibold hidden sm:inline-block hind">
                        {language === 'EN' ? 'EN / বাংলা' : 'বাংলা / EN'}
                    </span>
                    <span className="font-semibold sm:hidden">{language}</span>
                </button>

                {/* Login / User Status */}
                <div className="flex gap-2 items-center">
                    {loading ? (
                        <div className="w-12 flex justify-center items-center">
                            <span className="loading loading-spinner text-teal-600 loading-md"></span>
                        </div>
                    ) : user ? (
                        <div className="flex items-center gap-3 relative group">
                            <div className="avatar avatar-online relative">
                                <div className="w-10 rounded-full border border-teal-500">
                                    {user.photoURL ? (
                                        <img src={user.photoURL} alt="User Avatar" />
                                    ) : (
                                        <div className="flex items-center justify-center w-full h-full text-xl bg-slate-800 text-teal-400">
                                            <FaUser />
                                        </div>
                                    )}
                                </div>
                                <span className="absolute left-[-20px] top-12 opacity-0 group-hover:opacity-100 transition-all duration-300 bg-black text-white text-xs px-2 py-1 rounded whitespace-nowrap shadow-md z-50">
                                    {user.displayName || "User"}
                                </span>
                            </div>
                            <button
                                onClick={handleLogout}
                                className="btn btn-sm sm:btn-md btn-outline border-teal-600 bg-teal-600 hover:border-white text-white rounded-2xl raleway font-semibold transition-all duration-300 shadow-sm hover:bg-base-100 cursor-pointer"
                            >
                                Logout
                            </button>
                        </div>
                    ) : (
                        <div className="flex gap-2">
                            <button
                                onClick={handleNavigateToLogin}
                                className="btn btn-sm sm:btn-md btn-outline border-teal-600 text-teal-600 hover:border-teal-600 hover:text-white rounded-2xl raleway font-semibold transition-all duration-300 shadow-sm hover:bg-teal-600 cursor-pointer"
                            >
                                <LogIn size={18} className="hidden sm:inline-block" />
                                Login
                            </button>
                            <button
                                onClick={() => navigate('/auth/register')}
                                className="btn btn-sm sm:btn-md btn-outline border-teal-600 bg-teal-600 hover:border-white text-white rounded-2xl raleway font-semibold transition-all duration-300 shadow-sm hover:bg-base-100 cursor-pointer"
                            >
                                Register
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Navbar;