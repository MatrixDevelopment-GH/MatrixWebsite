import React, { Component, useEffect } from "react";
import { useRouter } from "next/router";

import ScrollTopButton from "../components/utils/scrollupbutton";

import * as ga from "../lib/ga"
import "../styles/globals.css";
import "tailwindcss/tailwind.css";
import "@fortawesome/fontawesome-svg-core/styles.css";

import { config } from "@fortawesome/fontawesome-svg-core";

config.autoAddCss = true;

export default function App({ Component, ...pageProps }) {
    const router = useRouter();

    useEffect(() => {
        async function crate() {
            const result = await import("@widgetbot/crate");
            const Crate = await result.cdn();
    
            new Crate({
                server: "755687537753718815", // Matrix Development
                channel: "846856416870137887" // #general
            });
        };

        crate();

        const handleRouteChange = (url) => {
            ga.pageview(url)
        }

        router.events.on("routeChangeComplete", handleRouteChange);

        return () => {
            router.events.off("routeChangeComplete", handleRouteChange)
        }
    }, [router.events]);

    return (
        <>
            <Component {...pageProps} />
            <ScrollTopButton />
        </>
    );
}