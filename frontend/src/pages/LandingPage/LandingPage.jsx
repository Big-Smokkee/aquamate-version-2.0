import React from 'react';
import Hero from '../../HomeLayout/Hero/Hero';
import Features from '../../HomeLayout/Features/Features';
import HowItWorks from '../../HomeLayout/HowItWorks/HowItWorks';
import ProblemSolution from '../../HomeLayout/ProblemSolution/ProblemSolution';
import SDGAlignments from '../../HomeLayout/SDGAlignments/SDGAlignments';
import ContactUs from '../../HomeLayout/ContactUs/ContactUs';

const LandingPage = () => {
    return (
        <main className="scroll-smooth bg-slate-900 text-slate-100">
            {/* Hero Section */}
            <section id="hero">
                <Hero />
            </section>

            {/* Features Section */}
            <section id="features">
                <Features />
            </section>

            {/* How It Works Section */}
            <section id="how-it-works">
                <HowItWorks />
            </section>

            {/* Problem & Solution Section */}
            <section id="problem-solution">
                <ProblemSolution />
            </section>

            {/* Impacts / SDG Alignments Section */}
            <section id="impacts">
                <SDGAlignments />
            </section>

            {/* Contact Us Section */}
            <section id="contact">
                <ContactUs />
            </section>
        </main>
    );
};

export default LandingPage;