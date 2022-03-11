import type { AppProps } from "next/app";

import load from "../lib/util/loader";
import { useEffect } from "react";

import "../styles/globals.css";

function App({ Component, pageProps, router }: AppProps) {
    useEffect((): void => {
        load();

        router.events.on("routeChangeComplete", (): void => load());
    });

    return <Component {...pageProps} />;
}

export default App;