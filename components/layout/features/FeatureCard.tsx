import type { FeatureColor, NextComponent } from "../../../types/main";
import { Icon } from "../../../lib/next/components";
import { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { Link } from "../../../lib/next/components";

type FeatureCardProps = {
    icon?: IconDefinition;
    title: string;
    description: string;
    children?: React.ReactNode;
    color?: FeatureColor;
    barName?: string;
};

export const FeatureCard: NextComponent<FeatureCardProps> = ({ icon, title, description, children, color, barName }: FeatureCardProps): JSX.Element => {
    switch (color) {
        case "blue":
            return (
                <div className="flex flex-col gap-y-1 w-full md:w-1/2 lg:w-1/3 ease-in-out pr-12">
                    {!children && icon ? <span className={`mb-4 inline-block p-2 rounded-lg bg-blue-100 w-10 h-10 flex justify-center items-center`}>
                        <svg className={`w-max h-max text-blue-600`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <Icon icon={icon} />
                        </svg>
                    </span> : <></>}
                    {children}
                    <h1 className="font-black tracking-tighter text-xl text-gray-800 dark:text-mtxWhite">{title}</h1>
                    <p className="text-gray-500 dark:text-mtxWhite">{description}
                        {barName && <>
                            <br />
                            <br />
                            <Link href={`/products/${title.toLowerCase()}`} passHref={true}>
                                <span className="cursor-pointer hover:brightness-75 text-indigo-500 text-sm flex flex-row items-center gap-x-2 w-max"
                                    onMouseOver={(): void => {
                                        const bar: HTMLElement = document.getElementById(barName) as HTMLElement;
                                        if (bar) bar.style.width = "1.75rem";
                                    }}

                                    onMouseLeave={(): void => {
                                        const bar: HTMLElement = document.getElementById(barName) as HTMLElement;
                                        if (bar) bar.style.width = "1.25rem";
                                    }}>
                                    <div className="bg-indigo-500 w-5 h-0.5" id={barName} style={{
                                        transition: "width 1s"
                                    }}></div>Learn More
                                </span>
                            </Link>
                        </>}
                    </p>
                </div>
            );
        case "green":
            return (
                <div className="flex flex-col gap-y-1 w-full md:w-1/2 lg:w-1/3 ease-in-out pr-12">
                    {!children && icon ? <span className={`mb-4 inline-block p-2 rounded-lg bg-green-100 w-10 h-10 flex justify-center items-center`}>
                        <svg className={`w-max h-max text-green-600`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <Icon icon={icon} />
                        </svg>
                    </span> : <></>}
                    {children}
                    <h1 className="font-black tracking-tighter text-xl text-gray-800 dark:text-mtxWhite">{title}</h1>
                    <p className="text-gray-500 dark:text-mtxWhite">{description}
                        {barName && <>
                            <br />
                            <br />
                            <Link href={`/products/${title.toLowerCase()}`} passHref={true}>
                                <span className="hover:brightness-75 text-green-500 text-sm flex flex-row items-center gap-x-2 w-max"
                                    onMouseOver={(): void => {
                                        const bar: HTMLElement = document.getElementById(barName) as HTMLElement;
                                        if (bar) bar.style.width = "1.75rem";
                                    }}

                                    onMouseLeave={(): void => {
                                        const bar: HTMLElement = document.getElementById(barName) as HTMLElement;
                                        if (bar) bar.style.width = "1.25rem";
                                    }}>
                                    <div className="bg-indigo-500 w-5 h-0.5" id={barName} style={{
                                        transition: "width 1s"
                                    }}></div>Learn More
                                </span>
                            </Link>
                        </>}
                    </p>
                </div>
            );
        case "indigo":
            return (
                <div className="flex flex-col gap-y-1 w-full md:w-1/2 lg:w-1/3 ease-in-out pr-12">
                    {!children && icon ? <span className={`mb-4 inline-block p-2 rounded-lg bg-indigo-100 w-10 h-10 flex justify-center items-center`}>
                        <svg className={`w-max h-max text-indigo-600`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <Icon icon={icon} />
                        </svg>
                    </span> : <></>}
                    {children}
                    <h1 className="font-black tracking-tighter text-xl text-gray-800 dark:text-mtxWhite">{title}</h1>
                    <p className="text-gray-500 dark:text-mtxWhite">{description}
                        {barName && <>
                            <br />
                            <br />
                            <Link href={`/products/${title.toLowerCase()}`} passHref={true}>
                                <span className="hover:brightness-75 text-indigo-500 text-sm flex flex-row items-center gap-x-2 w-max"
                                    onMouseOver={(): void => {
                                        const bar: HTMLElement = document.getElementById(barName) as HTMLElement;
                                        if (bar) bar.style.width = "1.75rem";
                                    }}

                                    onMouseLeave={(): void => {
                                        const bar: HTMLElement = document.getElementById(barName) as HTMLElement;
                                        if (bar) bar.style.width = "1.25rem";
                                    }}>
                                    <div className="bg-indigo-500 w-5 h-0.5" id={barName} style={{
                                        transition: "width 1s"
                                    }}></div>Learn More
                                </span>
                            </Link>
                        </>}
                    </p>
                </div>
            );
        case "orange":
            return (
                <div className="flex flex-col gap-y-1 w-full md:w-1/2 lg:w-1/3 ease-in-out pr-12">
                    {!children && icon ? <span className={`mb-4 inline-block p-2 rounded-lg bg-orange-100 w-10 h-10 flex justify-center items-center`}>
                        <svg className={`w-max h-max text-orange-600`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <Icon icon={icon} />
                        </svg>
                    </span> : <></>}
                    {children}
                    <h1 className="font-black tracking-tighter text-xl text-gray-800 dark:text-mtxWhite">{title}</h1>
                    <p className="text-gray-500 dark:text-mtxWhite">{description}
                        {barName && <>
                            <br />
                            <br />
                            <Link href={`/products/${title.toLowerCase()}`} passHref={true}>
                                <span className="hover:brightness-75 text-indigo-500 text-sm flex flex-row items-center gap-x-2 w-max"
                                    onMouseOver={(): void => {
                                        const bar: HTMLElement = document.getElementById(barName) as HTMLElement;
                                        if (bar) bar.style.width = "1.75rem";
                                    }}

                                    onMouseLeave={(): void => {
                                        const bar: HTMLElement = document.getElementById(barName) as HTMLElement;
                                        if (bar) bar.style.width = "1.25rem";
                                    }}>
                                    <div className="bg-indigo-500 w-5 h-0.5" id={barName} style={{
                                        transition: "width 1s"
                                    }}></div>Learn More
                                </span>
                            </Link>
                        </>}
                    </p>
                </div>
            );
        case "pink":
            return (
                <div className="flex flex-col gap-y-1 w-full md:w-1/2 lg:w-1/3 ease-in-out pr-12">
                    {!children && icon ? <span className={`mb-4 inline-block p-2 rounded-lg bg-pink-100 w-10 h-10 flex justify-center items-center`}>
                        <svg className={`w-max h-max text-pink-600`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <Icon icon={icon} />
                        </svg>
                    </span> : <></>}
                    {children}
                    <h1 className="font-black tracking-tighter text-xl text-gray-800 dark:text-mtxWhite">{title}</h1>
                    <p className="text-gray-500 dark:text-mtxWhite">{description}
                        {barName && <>
                            <br />
                            <br />
                            <Link href={`/products/${title.toLowerCase()}`} passHref={true}>
                                <span className="hover:brightness-75 text-indigo-500 text-sm flex flex-row items-center gap-x-2 w-max"
                                    onMouseOver={(): void => {
                                        const bar: HTMLElement = document.getElementById(barName) as HTMLElement;
                                        if (bar) bar.style.width = "1.75rem";
                                    }}

                                    onMouseLeave={(): void => {
                                        const bar: HTMLElement = document.getElementById(barName) as HTMLElement;
                                        if (bar) bar.style.width = "1.25rem";
                                    }}>
                                    <div className="bg-indigo-500 w-5 h-0.5" id={barName} style={{
                                        transition: "width 1s"
                                    }}></div>Learn More
                                </span>
                            </Link>
                        </>}
                    </p>
                </div>
            );
        default: {
            return (
                <div className="flex flex-col gap-y-1 w-full md:w-1/2 lg:w-1/3 ease-in-out pr-12">
                    {!children && icon ? <span className={`mb-4 inline-block p-2 rounded-lg bg-${color}-100 w-10 h-10 flex justify-center items-center`}>
                        <svg className={`w-max h-max text-${color}-600`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <Icon icon={icon} />
                        </svg>
                    </span> : <></>}
                    {children}
                    <h1 className="font-black tracking-tighter text-xl text-gray-800 dark:text-mtxWhite">{title}</h1>
                    <p className="text-gray-500 dark:text-mtxWhite">{description}
                        {barName && <>
                            <br />
                            <br />
                            <Link href={`/products/${title.toLowerCase()}`} passHref={true}>
                                <span className="hover:brightness-75 text-indigo-500 text-sm flex flex-row items-center gap-x-2 w-max"
                                    onMouseOver={(): void => {
                                        const bar: HTMLElement = document.getElementById(barName) as HTMLElement;
                                        if (bar) bar.style.width = "1.75rem";
                                    }}

                                    onMouseLeave={(): void => {
                                        const bar: HTMLElement = document.getElementById(barName) as HTMLElement;
                                        if (bar) bar.style.width = "1.25rem";
                                    }}>
                                    <div className="bg-indigo-500 w-5 h-0.5" id={barName} style={{
                                        transition: "width 1s"
                                    }}></div>Learn More
                                </span>
                            </Link>
                        </>}
                    </p>
                </div>
            );
        }
    }
};