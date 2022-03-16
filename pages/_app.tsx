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
        AOS.init({
            once: true
        });
        const skipButton: HTMLElement | null = document.getElementById("intro-skip");
        if (skipButton) skipButton.addEventListener("click", (): void => {
            setSkipped(true);
            return load();
        });

        fetch("https://ipapi.co/json")
            .then((response): Promise<IPResponse> => response.json())
            .then((data: IPResponse): void => {
                if (!window.localStorage.getItem(data.ip)) {
                    window.localStorage.setItem(data.ip, data.ip);
                    return setNew(true);
                } else if (window.localStorage.getItem(data.ip) === data.ip) {
                    router.events.on("routeChangeComplete", (): void => load());
                    return load();
                }
            })
            .catch((): void => setNew(false));
    }, [router.events]);

    return isNew ? skipped ? <Component {...pageProps} /> : <Introduction /> : <Component {...pageProps} />;
}

export default App;