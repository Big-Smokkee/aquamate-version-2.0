import React, { Suspense } from 'react';
import Features from '../../components/Features/Features'
import Hero from '../../components/Hero/Hero'
import HowItWorks from '../../components/HowItWorks/HowItWorks'
import Navbar from '../../components/Navbar/Navbar'
import PricingROI from '../../components/PricingROI/PricingROI'
import ProblemSolution from '../../components/ProblemSolution/ProblemSolution'
import ContactUs from '../../components/ContactUs/ContactUs'
import Footer from '../../components/Footer/Footer'

import SDGAlignments from '../../components/SDGAlignments/SDGAlignments'

const featurePromise = fetch('featureData.json').then(res => res.json())
const howItWorksPromise = fetch('workingProcedure.json').then(res => res.json())
const SDGAlignmentProimise = fetch('SDG.json').then(res => res.json())

const LandingPage = () => {
    return (
        <body>
            <nav>
                <Navbar></Navbar>
            </nav>
            <Hero></Hero>
            <Suspense fallback={<span>loading</span>}>
                <Features featurePromise={featurePromise}></Features>
            </Suspense>
            <Suspense fallback={<span>loading.</span>}>
                <HowItWorks howItWorksPromise={howItWorksPromise}></HowItWorks>
            </Suspense>
            <ProblemSolution></ProblemSolution>
            <Suspense fallback={<span>loading.</span>}>
                <SDGAlignments SDGAlignmentProimise={SDGAlignmentProimise}></SDGAlignments>
            </Suspense>
            <PricingROI></PricingROI>
            <ContactUs></ContactUs>

            <footer>
                <Footer></Footer>
            </footer>
        </body >
    );
};

export default LandingPage;