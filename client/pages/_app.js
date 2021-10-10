import { useState, useEffect } from "react";
import { useRouter } from "next/router";

import Loader from "../components/loader";

import "../styles/globals.css";
import "tailwindcss/tailwind.css";

import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
config.autoAddCss = false;

function App({ Component, pageProps }) {
    const router = useRouter();
    const [isLoading, setLoading] = useState(false)

    useEffect(() => {
        const handleStart = (url) => {
            url !== router.pathname ? setLoading(true) : setLoading(false);
        };
        const handleComplete = (url) => setLoading(false);

        router.events.on("routeChangeStart", handleStart);
        router.events.on("routeChangeComplete", handleComplete);
        router.events.on("routeChangeError", handleComplete);
    }, [router]);

    useEffect(() => {
        document.addEventListener("DOMContentLoaded", () => {
            const cursor = document.querySelector(".cursor");
            const style = getComputedStyle(cursor);
    
            window.addEventListener("mousemove", (e) => {
                style.left = e.pageX + "px";
                style.top = e.pageY + "px";
                cursor.setAttribute("data-fromTop", cursor.offsetTop - scrollY);
            });
            window.addEventListener("scroll", () => {
                const fromTop = cursor.getAttribute("data-fromTop");
                style.top = scrollY + parseInt(fromTop) + "px";
            });
            window.addEventListener("click", () => {
                if (cursor.classList.contains("click")) {
                    cursor.classList.remove("click");
                    void cursor.offsetWidth; 
                    cursor.classList.add("click");
                } else {
                    cursor.classList.add("click");
                };
            });
        });
    }, []);

    return (
        <>
            {isLoading ? <Loader loading={isLoading} /> : <Component {...pageProps} />}
        </>
    );
};

export default App;