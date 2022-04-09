import type { AppProps } from "next/app";
import { NextRouter, useRouter } from "next/router";
import { Script } from "../lib/next/components";
import { ScrollButton } from "../components/utils/ScrollButton";
import { SessionProvider } from "next-auth/react";

import { useEffect } from "react";

import AOS from "aos";
import NProgress from "nprogress";

import "css-doodle";
import "aos/dist/aos.css";
import "../lib/nprogress/nprogress.js";
import "../lib/nprogress/nprogress.css";
import "../styles/globals.css";
import "../lib/css/animations.css";
import "../lib/css/tailwind.css";

function App({ Component, pageProps: { session, ...pageProps } }: AppProps) {
    const router: NextRouter = useRouter();

    useEffect((): (() => void) => {
        if (localStorage.getItem("color-theme") === "dark" || (!("color-theme" in localStorage) && window.matchMedia("(prefers-color-scheme: light)").matches)) {
            document.documentElement.classList.add("dark");
        } else {
            document.documentElement.classList.remove("dark");
        }
    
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

        NProgress.configure({
            template: "<div class='bar' role='bar' style='height: 0.7rem; background: radial-gradient(circle, rgba(63,94,251,1) 0%, rgba(252,70,107,1) 100%);'></div>"
        });

        const handleStart: (_url: string) => NProgress.NProgress = (_url: string): NProgress.NProgress => NProgress.start();
        const handleStop: () => NProgress.NProgress = (): NProgress.NProgress => NProgress.done();

        router.events.on("routeChangeStart", handleStart);
        router.events.on("routeChangeComplete", handleStop);
        router.events.on("routeChangeError", handleStop);

        return (): void => {
            router.events.off("routeChangeStart", handleStart);
            router.events.off("routeChangeComplete", handleStop);
            router.events.off("routeChangeError", handleStop);
        };
    }, [router.events]);

    return <SessionProvider session={session}>
            <Script async src="https://arc.io/widget.min.js#E47aGAEg" />
            <div className="font-acquire fixed block dark:text-white text-xs lg:text-sm flex flex-row items-center gap-x-2 text-mtxGray lg:-rotate-90 left-14 md:left-14 lg:-left-20 bottom-5 lg:bottom-40" style={{ zIndex: 999 }}>
                Matrix Development
                <div className="bg-mtxGray dark:bg-mtxWhite w-12 h-0.5"></div>
            </div>
            <Component {...pageProps} />
            <ScrollButton />
    </SessionProvider>;
}

export default App;