import { ScrollButton } from "@matrix/components/buttons";
import { Script } from "@matrix/components/core";
import Crate from "@widgetbot/crate/dist/api";
import AOS from "aos";
import type { AppProps } from "next/app";
import { NextRouter, useRouter } from "next/router";
import { SessionProvider } from "next-auth/react";
import NProgress from "nprogress";
import { useEffect } from "react";

import "aos/dist/aos.css";
import "@matrix/lib/nprogress/nprogress.js";
import "@matrix/lib/nprogress/nprogress.css";
import "@matrix/styles/globals.css";
import "@matrix/styles/animations.css";

function App({
	Component,
	pageProps: { session, ...pageProps },
}: AppProps): JSX.Element {
	const router: NextRouter = useRouter();

	useEffect((): (() => void) => {
		if (
			localStorage.getItem("color-theme") === "dark" ||
			(!("color-theme" in localStorage) &&
				window.matchMedia("(prefers-color-scheme: dark)").matches)
		) {
			document.documentElement.classList.add("dark");
		} else {
			document.documentElement.classList.remove("dark");
		}

		AOS.init();

		async function crate(): Promise<void> {
			const result: typeof import("@widgetbot/crate") = await import(
				"@widgetbot/crate"
			);
			const Widget: typeof Crate = await result.cdn();

			new Widget({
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
                `,
			});
		}

		crate();

		NProgress.configure({
			template:
				"<div class='bar' role='bar' style='height: 0.5rem; background: radial-gradient(circle, rgba(63,94,251,1) 0%, rgba(252,70,107,1) 100%);'></div>",
		});

		const handleStart: (_url: string) => NProgress.NProgress = (
			_url: string
		): NProgress.NProgress => NProgress.start();
		const handleStop: () => NProgress.NProgress = (): NProgress.NProgress =>
			NProgress.done();

		router.events.on("routeChangeStart", handleStart);
		router.events.on("routeChangeComplete", handleStop);
		router.events.on("routeChangeError", handleStop);

		return (): void => {
			router.events.off("routeChangeStart", handleStart);
			router.events.off("routeChangeComplete", handleStop);
			router.events.off("routeChangeError", handleStop);
		};
	}, [router.events]);

	return (
		<SessionProvider session={session}>
			<Script async src={process.env.ARC_SCRIPT} />

			<div
				className="font-acquire fixed dark:text-white text-xs lg:text-sm flex flex-row items-center gap-x-2 text-mtxGray lg:-rotate-90 left-5 md:left-14 lg:-left-20 bottom-5 lg:bottom-40"
				style={{ zIndex: 999 }}
			>
				Matrix Development
				<div className="bg-mtxGray dark:bg-mtxWhite w-12 h-0.5"></div>
			</div>

			<Component {...pageProps} />
			<ScrollButton />
		</SessionProvider>
	);
}

export default App;
