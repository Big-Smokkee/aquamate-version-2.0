import React, { use, useState } from 'react';
import { Menu, Globe, LogIn } from 'lucide-react';
import aquaMateLogoNight from '../../assets/Aqua_Mate_Logo.png'
import { Link, NavLink, useNavigate } from 'react-router';
import { AuthContext } from '../../provider/AuthProvider';
import toast from 'react-hot-toast';
import { FaUser } from 'react-icons/fa';

const Navbar = () => {
    const { user, loading, logoutUser, setUser } = use(AuthContext);

    console.log(user);
    const handleLogout = () => {
        logoutUser()
            .then(() => {
                toast("Logout Successfull");
                setUser(null);
            })
            .catch((err) => {
                toast("There was a problem when logging out");
                console.log(err);
            })
    }
    // State for language toggle (Default: English)
    const [language, setLanguage] = useState('EN');

    // Navigator
    const navigate = useNavigate();

    const toggleLanguage = () => {
        setLanguage(language === 'EN' ? 'BN' : 'EN');
    };

    const handleNavigateToLogin = () => {
        navigate('/auth/login');
    };

    // Using NavLink instead of Link to leverage the automatic .active class
    const links = (
        <>
            <li><NavLink to="/" className="hover:text-emerald-500 transition-colors">Home</NavLink></li>
            <li><NavLink to="/features" className="hover:text-emerald-500 transition-colors">Features</NavLink></li>
            <li><NavLink to="/working-procedure" className="hover:text-emerald-500 transition-colors">How it Works</NavLink></li>
            <li><NavLink to="/impact" className="hover:text-emerald-500 transition-colors">Impact</NavLink></li>
            {
                user ?
                    (
                        <li><NavLink to="/user/dashboard" className="hover:text-emerald-500 transition-colors">Profile</NavLink></li>
                    )
                    :
                    (
                        <li><NavLink to="/user" className="hover:text-emerald-500 transition-colors">Profile</NavLink></li>
                    )
            }
        </>
    );

    return (
        <div className="navbar bg-base-100 shadow-sm sticky top-0 z-50 px-4 lg:px-12 inter">

            {/* --- Mobile Menu & Logo (Left) --- */}
            <div className="navbar-start">
                {/* Mobile Hamburger Dropdown */}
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
                <NavLink to="/" className=" hover:bg-transparent px-1 h-auto">
                    <img
                        src={aquaMateLogoNight} // ideally replace with aquamate-logo.svg
                        alt="Aquamate Logo"
                        className="h-16 w-auto object-contain block"
                    />
                </NavLink>
            </div>

            {/* --- Desktop Links (Center) --- */}
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1 font-medium ">
                    {links}
                </ul>
            </div>

            {/* --- Actions (Right) --- */}
            <div className="navbar-end flex gap-2 sm:gap-4 items-center">
                {/* Language Toggle */}
                <button
                    onClick={toggleLanguage}
                    className="btn btn-ghost btn-sm sm:btn-md flex items-center gap-1.5 px-2"
                    aria-label="Toggle Language"
                >
                    <Globe size={18} className="text-base-content/70" />
                    <span className="font-semibold hidden sm:inline-block hind">
                        {language === 'EN' ? 'EN / বাংলা' : 'বাংলা / EN'}
                    </span>
                    <span className="font-semibold sm:hidden">{language}</span>
                </button>

                {/* Login Button - Configured with outline, theme color, and black hover */}
                <div className="navbar-end flex gap-2">
                    {
                        loading ? (
                            // ফায়ারবেস যখন ইউজার খুঁজছে, তখন এই ছোট ডেইজিইউআই স্পিনারটা দেখাবে (কোনো ফ্লিকারিং হবে না)
                            <div className="w-12 flex justify-center items-center">
                                <span className="loading loading-spinner text-teal-600 loading-md"></span>
                            </div>
                        ) :
                            user ?
                                (<div className="flex items-center gap-3 relative group">
                                    <div className="avatar avatar-online relative">
                                        <div className="w-12 rounded-full">
                                            {
                                                user.photoURL !== null ? <img src={user.photoURL} alt="Invalid" />
                                                    :
                                                    <div className="flex items-center justify-center w-full h-full text-2xl">
                                                        <span className="text-emerald-500"><FaUser></FaUser></span>
                                                    </div>

                                            }
                                        </div>
                                        {/* Hover text */}
                                        <span className="absolute left-[-20] top-1/2 -translate-y-1/2 
                     opacity-0 group-hover:opacity-100 
                     transition-all duration-300 
                     bg-black text-white text-sm px-2 py-1 rounded">
                                            {user.displayName || "User"}
                                        </span>
                                    </div>
                                    <button
                                        onClick={handleLogout}
                                        className="btn btn-sm sm:btn-md btn-outline border-teal-600  bg-teal-600 hover:border-white text-white rounded-2xl raleway font-semibold transition-all duration-300 shadow-sm hover:bg-base-100"
                                    >
                                        Logout
                                    </button>
                                </div>)
                                :
                                (<div className='flex gap-2'>
                                    <button
                                        onClick={handleNavigateToLogin}
                                        className="btn btn-sm sm:btn-md btn-outline border-teal-600 text-teal-600  hover:border-teal-600 hover:text-white rounded-2xl raleway font-semibold transition-all duration-300 shadow-sm hover:bg-teal-600"
                                    >
                                        <LogIn size={18} className="hidden sm:inline-block" />
                                        Login
                                    </button>
                                    <button onClick={() => navigate('/auth/register')}
                                        className="btn btn-sm sm:btn-md btn-outline border-teal-600  bg-teal-600 hover:border-white text-white rounded-2xl raleway font-semibold transition-all duration-300 shadow-sm hover:bg-base-100">
                                        Register
                                    </button>
                                </div>)
                    }


                </div>

            </div>
        </div>
    );
};

export default Navbar;