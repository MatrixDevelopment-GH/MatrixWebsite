import { useState, useEffect } from "react";
import { useRouter } from "next/router";

import Loader from "../components/loader";

import "../styles/globals.css";
import "tailwindcss/tailwind.css";

function App({ Component, pageProps }) {
    const router = useRouter();
    const [isLoading, setLoading] = useState(false);


    useEffect(() => {
        const handleStart = (url) => {
            url !== router.pathname ? setLoading(true) : setLoading(false);
        };
        const handleComplete = (url) => setLoading(false);

        router.events.on("routeChangeStart", handleStart);
        router.events.on("routeChangeComplete", handleComplete);
        router.events.on("routeChangeError", handleComplete);
    }, [router]);

    return (
        <>
            {isLoading ? <Loader loading={isLoading} /> : <Component {...pageProps} />}
        </>
    );
};

export default App;