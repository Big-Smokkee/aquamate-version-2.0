import React from 'react';
import { Waves, Mail, Phone, MapPin } from 'lucide-react';
import fbImg from '../../assets/Icon.png'
import linkedIn from '../../assets/Vector.png'
import youtubeImage from '../../assets/Icon (2).png'
import aquaMateLogoNight from '../../assets/Aqua_Mate_Logo.png'
import { Link } from 'react-router';
const Footer = () => {
    return (
        <footer className="bg-base-300 text-base-content pt-16 pb-8 border-t border-base-200">
            <div className="container mx-auto px-6 lg:px-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

                    {/* Brand Info */}
                    <div className="flex flex-col gap-4">
                        {/* Brand Logo */}
                        <Link to="/" className="hover:bg-transparent px-1 h-auto">
                            <img
                                src={aquaMateLogoNight} // ideally replace with aquamate-logo.svg
                                alt="Aquamate Logo"
                                className="h-16 w-auto object-contain block"
                            />
                        </Link>
                        <p className="text-base-content/70 text-sm leading-relaxed">
                            Empowering smallholder farmers in Bangladesh with smart, IoT-enabled aquaculture. Reduce mortality, increase yield, and farm with confidence.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-bold text-lg mb-4 text-base-content raleway">Quick Links</h4>
                        <ul className="space-y-3 text-sm text-base-content/70 inter">
                            <li><a href="#features" className="hover:text-primary transition-colors">Features</a></li>
                            <li><a href="#how-it-works" className="hover:text-primary transition-colors">How it Works</a></li>
                            <li><a href="#pricing" className="hover:text-primary transition-colors">Pricing & ROI</a></li>
                            <li><a href="/login" className="hover:text-primary transition-colors">Farmer Login</a></li>
                        </ul>
                    </div>

                    {/* Contact Information */}
                    <div>
                        <h4 className="font-bold text-lg mb-4 text-base-content raleway">Contact Us</h4>
                        <ul className="space-y-3 text-sm text-base-content/70 inter">
                            <li className="flex items-center gap-3">
                                <Phone size={16} className="text-primary" />
                                <span>+880 1XXX-XXXXXX</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail size={16} className="text-primary" />
                                <span>support@aquamate.com.bd</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <MapPin size={16} className="text-primary shrink-0 mt-0.5" />
                                <span>Bangladesh</span>
                            </li>
                        </ul>
                    </div>

                    {/* SDG Alignment & Socials */}
                    <div>
                        <h4 className="font-bold text-lg mb-4 text-base-content raleway">Our Impact</h4>
                        <div className="flex flex-wrap gap-2 mb-6 inter">
                            <span className="badge badge-outline badge-sm">SDG 9: Innovation</span>
                            <span className="badge badge-outline badge-sm">SDG 14: Life Below Water</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <a href="#" className="p-2 bg-base-100 rounded-full hover:text-primary hover:shadow-md transition-all">
                                <img src={fbImg} alt="facebook image" />
                            </a>
                            <a href="#" className="p-2 bg-base-100 rounded-full hover:text-primary hover:shadow-md transition-all">
                                <img src={linkedIn} alt="linked in image" />
                            </a>
                            <a href="#" className="p-2 bg-base-100 rounded-full hover:text-primary hover:shadow-md transition-all">
                                <img src={youtubeImage} alt="youtube image" />
                            </a>
                        </div>
                    </div>

                </div>

                {/* Bottom Copyright */}
                <div className="pt-8 border-t border-base-content/10 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-base-content/60 text-center md:text-left space">
                        © {new Date().getFullYear()} Aqua Mate. All rights reserved.
                    </p>
                    <div className="flex gap-4 text-sm text-base-content/60 space">
                        <a href="#" className="hover:text-primary">Privacy Policy</a>
                        <a href="#" className="hover:text-primary">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;