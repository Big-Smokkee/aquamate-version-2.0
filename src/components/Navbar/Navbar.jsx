import React, { useState } from 'react';
import { Menu, Globe, LogIn } from 'lucide-react';
import aquaMateLogoNight from '../../assets/Aqua_Mate_Logo.png'
import { NavLink, useNavigate } from 'react-router';

const Navbar = () => {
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
                <button
                    onClick={handleNavigateToLogin}
                    className="btn btn-sm sm:btn-md btn-outline border-teal-600 text-teal-600  hover:border-teal-600 hover:text-white rounded-2xl raleway font-semibold transition-all duration-300 shadow-sm hover:bg-teal-600"
                >
                    <LogIn size={18} className="hidden sm:inline-block" />
                    Login
                </button>
            </div>
        </div>
    );
};

export default Navbar;