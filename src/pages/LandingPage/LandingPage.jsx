import Hero from '../../HomeLayout/Hero/Hero'
import ProblemSolution from '../../HomeLayout/ProblemSolution/ProblemSolution'
import ContactUs from '../../HomeLayout/ContactUs/ContactUs'


const LandingPage = () => {
    // const 
    return (
        <>
            <main>

                <section>
                    <Hero></Hero>
                </section>
                {/* <section>
                <Suspense fallback={<span>loading</span>}>
                    <Features featurePromise={featurePromise}></Features>
                </Suspense>
            </section> */}
                {/* <section>
                <Suspense fallback={<span>loading.</span>}>
                    <HowItWorks howItWorksPromise={howItWorksPromise}></HowItWorks>
                </Suspense>
            </section> */}
                <section>
                    <ProblemSolution></ProblemSolution>
                </section>
                {/* <section>
                <Suspense fallback={<span>loading.</span>}>
                    <SDGAlignments SDGAlignmentProimise={SDGAlignmentProimise}></SDGAlignments>
                </Suspense>
            </section> */}
                <section>
                    <ContactUs></ContactUs>
                </section>
            </main>
        </ >
    );
};

export default LandingPage;