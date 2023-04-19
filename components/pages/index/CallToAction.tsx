import { CallToAction } from "../../layout/sections/CallToAction";
import { Discord } from "../../icons/Discord";

export const CallToActions = () => (
    <CallToAction id="join">
        <h1
            className="text-4xl md:text-6xl font-black leading-10 tracking-tight leading-extratight text-gray-900 dark:text-white"
            data-aos="fade-up"
            data-aos-duration="1000">
            Ready to join the crew?
        </h1>
        <button
            className="w-max flex flex-row gap-x-3 items-center px-8 py-4 text-xs md:text-base font-medium leading-6 text-center text-white transition bg-blue-700 rounded shadow ripple hover:shadow-lg hover:bg-blue-800 focus:outline-none"
            data-aos="fade-up"
            data-aos-duration="1000">
            <Discord className="h-6 md:h-8" style={{ fill: "white" }} />
            Join us on Discord
        </button>
    </CallToAction>
);
