import { PageSection } from "../../layout/sections/PageSection";
import { AnimatedContainer } from "../../layout/containers/AnimatedContainer";

export const Description = () => (
    <PageSection
        className="py-20 md:py-0 px-10 md:px-20 bg-gray-100 dark:bg-mtxDarkGray"
        id="who-we-are">
        <AnimatedContainer animated="up">
            <div className="flex flex-col md:flex-row justify-start xl:gap-x-10 gap-y-5">
                <h2 className="text-mtxGray dark:text-white text-4xl md:text-5xl font-black tracking-tighter md:w-1/2 2xl:text-7xl">
                    We don&apos;t shape reality, we{" "}
                    <span className="text-indigo-500">create</span> it.
                </h2>

                <div className="flex flex-col flex-wrap gap-y-10 md:w-1/2 2xl:text-xl">
                    <p className="dark:text-white">
                        Matrix Development is a development group. We&apos;re a
                        group that develops things. These things can range from
                        Discord bots to video games on different platforms.
                        We&apos;re a development group striving to become one of
                        the best development groups to ever exist. We are
                        currently developing products on several platforms.
                    </p>

                    <p className="dark:text-white">
                        Our only motive is reputation. That&apos;s practically
                        the only thing we strive for. We were founded by a group
                        of individuals influenced by their love for programming.
                        We chose the name Matrix Development, because it&apos;s
                        a combination of Cryptography and Software development
                        which is what we do and what we aim to become better at
                        to benefit others across the globe.
                    </p>
                </div>
            </div>
        </AnimatedContainer>
    </PageSection>
);
