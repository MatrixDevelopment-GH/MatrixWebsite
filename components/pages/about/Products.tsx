import type { Feature } from "../../../types/main";

import { PageSection } from "../../layout/sections/PageSection"
import { PageBreak } from "../../utils/PageBreak";
import { Link } from "../../layout/Next"
import { AnimatedContainer } from "../../layout/containers/AnimatedContainer"
import { FeatureContainer } from "../../layout/containers/FeatureContainer"
import { FeatureCard } from "../../layout/cards/FeatureCard";

import { links } from "../../../lib/constants"
import products from "../../../lib/data/products.json";

export const Products = () => (
    <PageSection className="flex flex-col" id="products" padding>
        <div className="flex flex-col gap-y-20">
            <div className="flex flex-col justify-start gap-y-5 w-full px-0 lg:px-20 pt-20">
                <h2 className="lg:px-0 text-4xl md:text-6xl font-black leading-10 tracking-tighter leading-extratight text-gray-900 dark:text-mtxWhite 2xl:text-7xl">
                    Products
                </h2>
                <p className="dark:text-mtxWhite 2xl:text-xl">
                    The following are the Discord bots we&apos;ve been
                    working on for quite a while now. To view more
                    information about each bot, visit our{" "}
                    <span className="text-blue-400 underline hover:text-blue-500">
                        <Link href={links["docs"]}>
                            documentation site.
                        </Link>
                    </span>
                </p>
            </div>

            <AnimatedContainer animated="up">
                <FeatureContainer>
                    {(products.bots as Feature[]).map(
                        (
                            feature: Feature,
                            index: number
                        ): JSX.Element => (
                            <FeatureCard
                                key={feature.title}
                                title={feature.title}
                                description={feature.description}
                                color={feature.color}
                                barName={
                                    feature.title === "Adix" ||
                                    feature.title === "Lynx"
                                        ? `product-bar-${index}`
                                        : undefined
                                }>
                                <div
                                    className="h-12 w-12 rounded-full"
                                    style={{
                                        backgroundImage: `url(${feature.iconURL})`,
                                        backgroundRepeat: "no-repeat",
                                        backgroundSize: "cover",
                                        backgroundPosition: "center"
                                    }}
                                />
                                <PageBreak height="4" />
                            </FeatureCard>
                        )
                    )}
                </FeatureContainer>
            </AnimatedContainer>
        </div>
    </PageSection>
)