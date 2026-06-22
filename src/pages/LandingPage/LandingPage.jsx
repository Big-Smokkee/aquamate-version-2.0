import React, { Suspense } from 'react';
import Features from '../../HomeLayout/Features/Features'
import Hero from '../../HomeLayout/Hero/Hero'
import HowItWorks from '../../HomeLayout/HowItWorks/HowItWorks'
import ProblemSolution from '../../HomeLayout/ProblemSolution/ProblemSolution'
import ContactUs from '../../HomeLayout/ContactUs/ContactUs'
import SDGAlignments from '../../HomeLayout/SDGAlignments/SDGAlignments'

const featurePromise = fetch('/featureData.json').then(res => res.json())
const howItWorksPromise = fetch('/workingProcedure.json').then(res => res.json())
const SDGAlignmentProimise = fetch('/SDG.json').then(res => res.json())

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
                <ContactUs></ContactUs>
            </section>
        </ >
    );
};

export default LandingPage;