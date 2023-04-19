import { PageSection } from "../../layout/sections/PageSection";
import { AnimatedContainer } from "../../layout/containers/AnimatedContainer";

export const Description_2 = () => (
    <PageSection className="py-20 md:py-0 px-10 md:px-20" id="what-we-do">
        <AnimatedContainer animated="up">
            <div className="flex flex-col md:flex-row justify-start xl:gap-x-10 gap-y-5">
                <h2 className="text-mtxGray dark:text-white text-4xl md:text-5xl font-black tracking-tighter md:w-1/2 2xl:text-7xl">
                    Matrix not just as an organisation, but a{" "}
                    <span className="text-indigo-500">community</span>.
                </h2>
                <div className="flex flex-col flex-wrap gap-y-10 md:w-1/2 2xl:text-xl">
                    <p className="dark:text-white">
                        As a development group, we&apos;re only developing a
                        couple Discord bots and a utility API for other
                        Discord-based-developers to use. We plan on doing
                        something with RPCs after our API is setup. We may
                        expand to a completely different platform or develop
                        something else developers can use in their programming
                        journey. However, we&apos;re not only a development
                        group.
                    </p>

                    <p className="dark:text-white">
                        We&apos;re also a community and as a community, we do
                        events, we do giveaways, and we have a bunch of perks
                        and rewards for those that participate and are active
                        members within our discord community. We also have a
                        bunch of features for people within our community to
                        use.
                    </p>
                </div>
            </div>
        </AnimatedContainer>
    </PageSection>
);
