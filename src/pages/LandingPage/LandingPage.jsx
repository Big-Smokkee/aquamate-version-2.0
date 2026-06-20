import React, { Suspense } from 'react';
import Features from '../../components/Features/Features'
import Hero from '../../components/Hero/Hero'
import HowItWorks from '../../components/HowItWorks/HowItWorks'
import PricingROI from '../../components/PricingROI/PricingROI'
import ProblemSolution from '../../components/ProblemSolution/ProblemSolution'
import ContactUs from '../../components/ContactUs/ContactUs'
import SDGAlignments from '../../components/SDGAlignments/SDGAlignments'

const featurePromise = fetch('featureData.json').then(res => res.json())
const howItWorksPromise = fetch('workingProcedure.json').then(res => res.json())
const SDGAlignmentProimise = fetch('SDG.json').then(res => res.json())

const LandingPage = () => {
    return (
        <>
            <section>
                <Hero></Hero>
            </section>
            <section>
                <Suspense fallback={<span>loading</span>}>
                    <Features featurePromise={featurePromise}></Features>
                </Suspense>
            </section>
            <section>
                <Suspense fallback={<span>loading.</span>}>
                    <HowItWorks howItWorksPromise={howItWorksPromise}></HowItWorks>
                </Suspense>
            </section>
            <section>
                <ProblemSolution></ProblemSolution>
            </section>
            <section>
                <Suspense fallback={<span>loading.</span>}>
                    <SDGAlignments SDGAlignmentProimise={SDGAlignmentProimise}></SDGAlignments>
                </Suspense>
            </section>
            <section>
                <PricingROI></PricingROI>
            </section>
            <section>
                <ContactUs></ContactUs>
            </section>
        </ >
    );
};

export default LandingPage;