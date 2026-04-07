import React, { useState } from 'react';
import { Menu, Waves, Globe, LogIn } from 'lucide-react';

const Navbar = () => {
    // State for language toggle (Default: English)
    const [language, setLanguage] = useState('EN');

    const toggleLanguage = () => {
        setLanguage(language === 'EN' ? 'BN' : 'EN');
    };

    return (
        <div className="navbar bg-base-100 shadow-sm sticky top-0 z-50 px-4 lg:px-12">
            {/* --- Mobile Menu & Logo (Left) --- */}
            <div className="navbar-start">
                {/* Mobile Hamburger Dropdown */}
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden -ml-3">
                        <Menu size={24} />
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-md dropdown-content mt-3 z-[1] p-2 shadow-lg bg-base-100 rounded-box w-52 border border-base-200"
                    >
                        <li><a href="#features">Features</a></li>
                        <li><a href="#how-it-works">How it Works</a></li>
                        <li><a href="#impact">Impact</a></li>
                        <li><a href="#pricing">Pricing</a></li>
                    </ul>
                </div>

                {/* Brand Logo */}
                <a href="/" className="btn btn-ghost text-xl flex items-center gap-2 hover:bg-transparent px-1">
                    <div className="p-1.5 bg-primary/10 rounded-lg text-primary">
                        <Waves size={24} />
                    </div>
                    <span className="font-bold tracking-tight">Aqua Mate</span>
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
                    <span className="font-semibold hidden sm:inline-block">
                        {language === 'EN' ? 'EN / বাংলা' : 'বাংলা / EN'}
                    </span>
                    <span className="font-semibold sm:hidden">{language}</span>
                </button>

                {/* Login Button */}
                <a href="/login" className="btn btn-primary btn-sm sm:btn-md shadow-md">
                    <LogIn size={18} className="hidden sm:inline-block" />
                    Login
                </a>
            </div>
        </div>
    );
};

export default Navbar;