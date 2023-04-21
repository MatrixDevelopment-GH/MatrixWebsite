import { PageSection } from "../../layout/sections/PageSection"
import { AnimatedContainer } from "../../layout/containers/AnimatedContainer"

export const Description_3 = () => (
    <PageSection
        className="py-20 md:py-0 px-10 md:px-20 bg-gray-100 dark:bg-mtxDarkGray"
        id="our-story">
        <AnimatedContainer animated="up">
            <div className="flex flex-col md:flex-row justify-start xl:gap-x-10 gap-y-5">
                <h2 className="text-mtxGray dark:text-white text-4xl md:text-5xl font-black tracking-tighter md:w-1/2 2xl:text-7xl">
                    Growth from{" "}
                    <span className="text-indigo-500">humble</span>{" "}
                    beginnings.
                </h2>
                <div className="flex flex-col flex-wrap gap-y-10 md:w-1/2 2xl:text-xl">
                    <p className="dark:text-white">
                        We started out as a small development group. We
                        didn&apos;t have any products at the time, just
                        a bunch of promises. Only a few people believed
                        in us at the time but overtime, we grew. We
                        continued to fight and we eventually saw some
                        progress. Fast forward to the present,
                        we&apos;ve had some amazing achievements and
                        we&apos;ve got a decent reputation at the
                        moment.
                    </p>
                </div>
            </div>
        </AnimatedContainer>
    </PageSection>
)