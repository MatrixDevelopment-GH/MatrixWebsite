import { Icon } from "../../../lib/next/components";
import { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import type { NextComponent } from "../../../types/main";

type FeatureCardProps = {
    icon?: IconDefinition;
    title: string;
    description: string;
    children?: React.ReactNode;
    color: "orange" | "green" | "blue" | "purple" | "indigo" | "pink";
};

export const FeatureCard: NextComponent<FeatureCardProps> = ({ icon, title, description, children, color }: FeatureCardProps): JSX.Element => {
    return (
        <div className="flex flex-col gap-y-1 w-full md:w-1/2 lg:w-1/3 hover:-translate-y-2 transition duration-1000 ease-in-out pr-12">
            <span className={`mb-4 inline-block p-2 rounded-lg bg-${color}-100 w-10 h-10 flex justify-center items-center`}>
                {!children && icon ? <svg className={`w-max h-max text-${color}-600`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <Icon icon={icon} />
                </svg> : <></>}
                {children}
            </span>
            <h1 className="font-black tracking-tighter text-xl text-gray-800 dark:text-mtxWhite">{title}</h1>
            <p className="text-gray-500 dark:text-mtxWhite">{description}</p>
        </div>
    );
};