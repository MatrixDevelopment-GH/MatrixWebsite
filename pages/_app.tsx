import type { AppProps } from "next/app";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { Introduction } from "../components/Introduction";
import type { IPResponse } from "../types/api";

import AOS from "aos";
import load from "../lib/util/loader";

import "aos/dist/aos.css";
import "../styles/globals.css";

function App({ Component, pageProps, router }: AppProps) {
    const [isNew, setNew]: [boolean, Dispatch<SetStateAction<boolean>>] = useState(false) as [boolean, Dispatch<SetStateAction<boolean>>];
    const [skipped, setSkipped]: [boolean, Dispatch<SetStateAction<boolean>>] = useState(false) as [boolean, Dispatch<SetStateAction<boolean>>];

    useEffect((): void => {
        AOS.init();

        async function crate() {
            const result: typeof import("@widgetbot/crate") = await import("@widgetbot/crate");
            const Crate = await result.cdn();
    
            new Crate({
                server: "755687537753718815",
                channel: "846854591450185778"
            });
        };

        crate();

        const skipButton: HTMLElement | null = document.getElementById("intro-skip");
        if (skipButton) skipButton.addEventListener("click", (): void => {
            setSkipped(true);
            // return load();
        });

        fetch("https://ipapi.co/json")
            .then((response): Promise<IPResponse> => response.json())
            .then((data: IPResponse): void => {
                if (!window.localStorage.getItem(data.ip)) {
                    window.localStorage.setItem(data.ip, data.ip);
                    return setNew(true);
                } else if (window.localStorage.getItem(data.ip) === data.ip) {
                    router.events.on("routeChangeComplete", (): void => load());
                    // return load();
                }
            })
            .catch((): void => setNew(false));
    }, [router.events]);

    return isNew ? skipped ? <>
        <div className="fixed block text-xs md:text-sm flex flex-row items-center gap-x-2 text-mtxGray md:-rotate-90 left-2 md:-left-16 bottom-5 md:bottom-32" style={{ zIndex: 999 }}>
            Matrix Development
            <div className="bg-mtxGray w-12 h-0.5"></div>
        </div>
        <Component {...pageProps} />
    </> : <Introduction /> : <>
        <div className="fixed block text-xs md:text-sm flex flex-row items-center gap-x-2 text-mtxGray md:-rotate-90 left-2 md:-left-16 bottom-5 md:bottom-32">
            Matrix Development
            <div className="bg-mtxGray w-12 h-0.5"></div>
        </div>
        <Component {...pageProps} />
    </>;
}

export default App;