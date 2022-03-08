import type { AppProps } from "next/app";
import { PrismaClient } from "@prisma/client";

import "../styles/globals.css";

function App({ Component, pageProps }: AppProps) {
    return <Component {...pageProps} />;
}

export default App;