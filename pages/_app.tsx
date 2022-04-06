import type { AppProps } from "next/app";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { Introduction } from "../components/Introduction";
import type { IPResponse } from "../types/api";
import { Script } from "../lib/next/components";
import { ScrollButton } from "../components/layout/ScrollButton";
import { SessionProvider } from "next-auth/react";
import { ThemeProvider } from "../components/contexts/ThemeContext";

import AOS from "aos";
// import load from "../lib/util/loader";

import "css-doodle";
import "aos/dist/aos.css";
import "../styles/globals.css";

function App({ Component, pageProps: { session, ...pageProps }, router }: AppProps) {
    const [isNew, setNew]: [boolean, Dispatch<SetStateAction<boolean>>] = useState(false) as [boolean, Dispatch<SetStateAction<boolean>>];
    const [skipped, setSkipped]: [boolean, Dispatch<SetStateAction<boolean>>] = useState(false) as [boolean, Dispatch<SetStateAction<boolean>>];

    useEffect((): void => {
        AOS.init();

        async function crate(): Promise<void> {
            const result: typeof import("@widgetbot/crate") = await import("@widgetbot/crate");
            const Crate = await result.cdn();

            new Crate({
                server: "755687537753718815",
                channel: "846854591450185778",
                css: `
                    @media (max-width: 500px) {
                        .css-1ig9tfq {
                            border-bottom-right-radius: 100%;
                            right: 1rem;
                            bottom: 1rem;
                        }
                    }
                `
            });
        };

        crate();

        const skipButton: HTMLElement | null = document.getElementById("intro-skip");
        if (skipButton) skipButton.addEventListener("click", (): void => {
            setSkipped(true);
            // return load();
        });

        const html: HTMLElement | null = document.querySelector("html");
        const theme: string | null = window.localStorage.getItem("mode");

        fetch("https://ipapi.co/json")
            .then((response): Promise<IPResponse> => response.json())
            .then((data: IPResponse): void => {
                if (!window.localStorage.getItem(data.ip)) {
                    window.localStorage.setItem(data.ip, data.ip);
                    return setNew(true);
                } else if (window.localStorage.getItem(data.ip) === data.ip) {
                    // router.events.on("routeChangeComplete", (): void => load());
                    // return load();
                }
            })
            .catch((): void => setNew(false));
    }, [router.events]);

    return isNew ? skipped ?
        <SessionProvider session={session}>
            <ThemeProvider>
                <Script async src="https://arc.io/widget.min.js#E47aGAEg" />
                <div className="side-bar fixed block dark:text-white text-xs lg:text-sm flex flex-row items-center gap-x-2 text-mtxGray lg:-rotate-90 left-14 md:left-14 lg:-left-20 bottom-5 lg:bottom-36" style={{ zIndex: 999 }}>
                    Matrix Development
                    <div className="bg-mtxGray dark:bg-mtxWhite w-12 h-0.5"></div>
                </div>
                <Component {...pageProps} />
                <ScrollButton />
            </ThemeProvider>
        </SessionProvider> : <Introduction /> : <SessionProvider session={session}>
        <ThemeProvider>
            <Script async src="https://arc.io/widget.min.js#E47aGAEg" />
            <div className="side-bar fixed block dark:text-white text-xs lg:text-sm flex flex-row items-center gap-x-2 text-mtxGray lg:-rotate-90 left-14 md:left-14 lg:-left-20 bottom-5 lg:bottom-40" style={{ zIndex: 999 }}>
                Matrix Development
                <div className="bg-mtxGray dark:bg-mtxWhite w-12 h-0.5"></div>
            </div>
            <Component {...pageProps} />
            <ScrollButton />
        </ThemeProvider>
    </SessionProvider>;
}

export default App;