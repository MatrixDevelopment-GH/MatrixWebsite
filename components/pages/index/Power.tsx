import { PageSection } from "../../layout/sections/PageSection";
import { Link } from "../../layout/Next";

export const Power = () => {
    return (
        <PageSection
            className="bg-gray-100 dark:bg-mtxDarkGray py-20  md:py-0 md:px-0"
            id="introduction">
            <div
                className="w-full lg:w-1/2 h-full flex flex-col justify-center justify-items-center gap-y-8 px-10 md:px-20"
                data-aos="fade-right"
                data-aos-duration="1000"
                data-aos-offset="200"
                data-aos-easing="ease-in-sine">
                <span className="bg-gray-300 text-gray-700 font-bold rounded-full px-2 py-1 uppercase w-max text-xs hover:text-mtxBlue">
                    Welcome to Matrix Development
                </span>
                <h1 className="text-5xl md:text-7xl font-black leading-10 tracking-tight leading-tightest lg:tracking-tighter text-gray-900 dark:text-mtxWhite 2xl:text-7xl">
                    Powering the developers.
                </h1>
                <p className="dark:text-mtxWhite 2xl:text-xl">
                    We&apos;re a small collective of imaginative developers
                    aiming high, inspired by our love for programming. We
                    believe in assisting the growth and developers of developers
                    all kind, new or experienced and pride ourselves on the
                    things we can do in order to make a difference to people
                    across the world.
                </p>
                <span className="relative inline-flex w-auto">
                    <Link href="/discord" passHref>
                        <a
                            type="button"
                            className="drop-shadow-2xl inline-flex items-center justify-center w-auto px-8 py-4 text-base font-bold leading-6 text-white dark:text-gray-900 bg-black dark:bg-mtxWhite border border-transparent rounded-lg md:w-auto hover:bg-gray-900 transition duration-500 ease-in-out transform hover:-translate-y-1">
                            Get Started
                        </a>
                    </Link>
                </span>
            </div>
            <div
                className="w-0 lg:w-1/2 min-h-screen"
                style={{
                    background:
                        "url(/assets/img/EEkxT1z8FT3TkWgusOlMJFJU810UlX2c.gif)",
                    backgroundRepeat: "no-repeat",
                    backgroundSize: "cover",
                    backgroundPosition: "center"
                }}></div>
        </PageSection>
    );
};
