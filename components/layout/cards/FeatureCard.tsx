import { AnimatedLink } from "../components/AnimatedLink";
import type { FeatureColor, NextComponent } from "../../../types/main";
import { Icon } from "../Next";
import { IconDefinition } from "@fortawesome/fontawesome-svg-core";

interface FeatureCardProps {
    icon?: IconDefinition;
    title: string;
    description: string;
    children?: React.ReactNode;
    color?: FeatureColor;
    barName?: string;
}

export const FeatureCard: NextComponent<FeatureCardProps> = ({
    icon,
    title,
    description,
    children,
    color,
    barName
}: FeatureCardProps): JSX.Element => {
    switch (color) {
        case "blue":
            return (
                <div className="flex flex-col gap-y-1 w-full md:w-1/2 lg:w-1/3 pr-12">
                    {!children && icon ? (
                        <span
                            className={`mb-4 p-2 rounded-lg bg-blue-100 w-10 h-10 flex justify-center items-center`}>
                            <svg
                                className={`w-max h-max text-blue-600`}
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor">
                                <Icon icon={icon} />
                            </svg>
                        </span>
                    ) : (
                        <></>
                    )}
                    <h1 className="font-black tracking-tighter text-xl text-gray-800 dark:text-mtxWhite">
                        {title}
                    </h1>
                    <p className="text-gray-500 dark:text-mtxWhite">
                        {description}
                    </p>
                </div>
            );
        case "green":
            return (
                <div className="flex flex-col gap-y-1 w-full md:w-1/2 lg:w-1/3 pr-12">
                    {!children && icon ? (
                        <span
                            className={`mb-4 p-2 rounded-lg bg-green-100 w-10 h-10 flex justify-center items-center`}>
                            <svg
                                className={`w-max h-max text-green-600`}
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor">
                                <Icon icon={icon} />
                            </svg>
                        </span>
                    ) : (
                        <></>
                    )}
                    <h1 className="font-black tracking-tighter text-xl text-gray-800 dark:text-mtxWhite">
                        {title}
                    </h1>
                    <p className="text-gray-500 dark:text-mtxWhite">
                        {description}
                    </p>
                </div>
            );
        case "indigo":
            return (
                <div className="flex flex-col gap-y-1 w-full md:w-1/2 lg:w-1/3 pr-12">
                    {!children && icon ? (
                        <span
                            className={`mb-4 p-2 rounded-lg bg-indigo-100 w-10 h-10 flex justify-center items-center`}>
                            <svg
                                className={`w-max h-max text-indigo-600`}
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor">
                                <Icon icon={icon} />
                            </svg>
                        </span>
                    ) : (
                        <></>
                    )}
                    <h1 className="font-black tracking-tighter text-xl text-gray-800 dark:text-mtxWhite">
                        {title}
                    </h1>
                    <p className="text-gray-500 dark:text-mtxWhite">
                        {description}
                    </p>
                </div>
            );
        case "orange":
            return (
                <div className="flex flex-col gap-y-1 w-full md:w-1/2 lg:w-1/3 pr-12">
                    {!children && icon ? (
                        <span
                            className={`mb-4 p-2 rounded-lg bg-orange-100 w-10 h-10 flex justify-center items-center`}>
                            <svg
                                className={`w-max h-max text-orange-600`}
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor">
                                <Icon icon={icon} />
                            </svg>
                        </span>
                    ) : (
                        <></>
                    )}
                    <h1 className="font-black tracking-tighter text-xl text-gray-800 dark:text-mtxWhite">
                        {title}
                    </h1>
                    <p className="text-gray-500 dark:text-mtxWhite">
                        {description}
                    </p>
                </div>
            );
        case "pink":
            return (
                <div className="flex flex-col gap-y-1 w-full md:w-1/2 lg:w-1/3 pr-12">
                    {!children && icon ? (
                        <span
                            className={`mb-4 p-2 rounded-lg bg-pink-100 w-10 h-10 flex justify-center items-center`}>
                            <svg
                                className={`w-max h-max text-pink-600`}
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor">
                                <Icon icon={icon} />
                            </svg>
                        </span>
                    ) : (
                        <></>
                    )}
                    <h1 className="font-black tracking-tighter text-xl text-gray-800 dark:text-mtxWhite">
                        {title}
                    </h1>
                    <p className="text-gray-500 dark:text-mtxWhite">
                        {description}
                    </p>
                </div>
            );
        default: {
            return (
                <div className="flex flex-col gap-y-1 w-full md:w-1/2 lg:w-1/3 pr-12">
                    {!children && icon ? (
                        <span
                            className={`mb-4 inline-block p-2 rounded-lg bg-${color}-100 w-10 h-10 flex justify-center items-center`}>
                            <svg
                                className={`w-max h-max text-${color}-600`}
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor">
                                <Icon icon={icon} />
                            </svg>
                        </span>
                    ) : (
                        <></>
                    )}
                    {children}
                    <h1 className="font-black tracking-tighter text-xl text-gray-800 dark:text-mtxWhite">
                        {title}
                    </h1>
                    <p className="text-gray-500 dark:text-mtxWhite">
                        {description}
                        {barName && (
                            <>
                                <br />
                                <br />
                                <AnimatedLink
                                    href={`/products/${title.toLowerCase()}`}
                                    id={barName}
                                    text="Learn More"
                                />
                            </>
                        )}
                    </p>
                </div>
            );
        }
    }
};
