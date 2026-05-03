import React, { useState } from 'react';
import { Menu, Waves, Globe, LogIn } from 'lucide-react';
import aquaMateLogoNight from '../../assets/Aquamate_logo_night_-removebg-preview.png'
import { useNavigate } from 'react-router';
const Navbar = () => {
    // State for language toggle (Default: English)
    const [language, setLanguage] = useState('EN');
    //navigator
    const navigate = useNavigate();
    const toggleLanguage = () => {
        setLanguage(language === 'EN' ? 'BN' : 'EN');
    };

    const handleNavigateToLogin = () => {
        navigate('/auth');
    }

    return (
        <div className="navbar bg-base shadow-sm sticky top-0 z-50 px-4 lg:px-12 inter">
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
                        <li><a href="#features">Features</a></li>
                        <li><a href="#how-it-works">How it Works</a></li>
                        <li><a href="#impact">Impact</a></li>
                        <li><a href="#pricing">Pricing</a></li>
                    </ul>
                </div>

                {/* Brand Logo */}
                <a href="/" className="btn btn-ghost  hover:bg-transparent px-1">
                    <img
                        src={aquaMateLogoNight}
                        alt="Aquamate Logo"
                        className="h-80 w-80 object-contain"
                        style={{ display: 'block' }}
                    />


                </a>
            </div>

            {/* --- Desktop Links (Center) --- */}
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1 font-medium text-base-content/80">
                    <li><a href="#features" className="hover:text-primary">Features</a></li>
                    <li><a href="#how-it-works" className="hover:text-primary">How it Works</a></li>
                    <li><a href="#impact" className="hover:text-primary">Impact</a></li>
                    <li><a href="#pricing" className="hover:text-primary">Pricing</a></li>
                </ul>
            </div>

            {/* --- Actions (Right) --- */}
            <div className="navbar-end flex gap-2 sm:gap-4">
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

                {/* Login Button */}
                <a className="btn  sm:btn-md  btn-lg shadow-lg bg-linear-to-r from-emerald-600 to-teal-600 rounded-2xl raleway font-semibold" onClick={() => handleNavigateToLogin()}>
                    <LogIn size={18} className="hidden sm:inline-block " />
                    Login
                </a>
            </div>
        </div>
    );
};

export default Navbar;