import { Image } from "../lib/next/components";
import type { NextComponent } from "../types/main";

import { meta } from "../lib/constants";
import { useEffect } from "react";

export const Introduction: NextComponent = (): JSX.Element => {
    useEffect((): void => {
        const introElements: HTMLElement[] = [];
        const stageOne: HTMLElement | null = document.getElementById("intro-stage-one");
        const stageTwo: HTMLElement | null = document.getElementById("intro-stage-two");
        const stageThree: HTMLElement | null = document.getElementById("intro-stage-three");
        const stageFour: HTMLElement | null = document.getElementById("intro-stage-four");
        const stageFive: HTMLElement | null = document.getElementById("intro-stage-five");

        if (stageOne) introElements.push(stageOne);
        if (stageTwo) introElements.push(stageTwo);
        if (stageThree) introElements.push(stageThree);
        if (stageFour) introElements.push(stageFour);
        if (stageFive) introElements.push(stageFive);

        if (introElements.length > 0 && stageOne && stageTwo && stageThree && stageFour && stageFive) {
            setTimeout((): void => {
                stageOne.classList.toggle("fade-out-long");
                stageTwo.classList.toggle("fade-in-long");
            }, 3000);

            setTimeout((): void => {
                stageTwo.classList.toggle("fade-out-long");
                stageThree.classList.toggle("fade-in-long");
            }, 7500);

            setTimeout((): void => {
                stageThree.classList.toggle("fade-out-long");
                stageFour.classList.toggle("fade-in-long");
            }, 12000);

            setTimeout((): void => {
                stageFour.classList.toggle("fade-out-long");
                stageFive.classList.toggle("fade-in-long");

                const skipButton: HTMLElement | null = document.getElementById("intro-skip");
                if (skipButton) skipButton.innerText = "View website";
            }, 17500);
        }
    });

    return (
        <div className="bg-mtxWhite min-h-screen hover:cursor-default">
            <div id="intro-stage-one" className="absolute text-mtxGray text-4xl top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 fade-in-long">Welcome</div>
            <div id="intro-stage-two" className="absolute text-mtxGray text-4xl top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0">to the</div>
            <div id="intro-stage-three" className="absolute text-mtxGray text-4xl top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0">immersive</div>
            <div id="intro-stage-four" className="absolute text-mtxGray text-4xl top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0">developer experience.</div>
            <div id="intro-stage-five" className="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 flex flex-row gap-x-5 opacity-0">
                <Image src={meta.icon} alt="Matrix Development Logo" height={70} width={80} />
                <div className="h-27 border-2 border-mtxGray bg-mtxGray"></div>
                <span className="text-mtxGray text-xl top-1/2 self-center">Matrix Development</span>
            </div>
            <span className="absolute bottom-2 text-center left-1/2 -translate-x-1/2 cursor-pointer" id="intro-skip">Skip</span>
        </div>
    );
};