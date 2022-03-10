import { Image } from "../lib/next/components";
import { MetaData } from "../components/MetaData";
import type { NextPage } from "next";

import metadata from "../lib/data/meta.json";
import styles from "../styles/Home.module.css";

const Home: NextPage = () => {
    return (
        <div className={styles.container}>
            <MetaData title={metadata["home"].title} description={metadata["home"].description} />

            <main className={styles.main}>
                <h1 className={styles.title}>
                    Welcome to <a href="https://matrixdev.xyz">Matrix Development!</a>
                </h1>

                <p className={styles.description}>
                    Get started by editing{" "}
                    <code className={styles.code}>pages/index.tsx</code>
                </p>

                <div className={styles.grid}>
                    <a href="https://docs.matrixdev.xyz/" className={styles.card}>
                        <h2>Documentation &rarr;</h2>
                        <p>Find in-depth information about Matrix Development&apos;s features and API.</p>
                    </a>

                    <a href="https://matrixdev.xyz/about/" className={styles.card}>
                        <h2>About &rarr;</h2>
                        <p>Learn about Matrix Development both as an organization and community!</p>
                    </a>

                    <a
                        href="https://github.com/MatrixDevelopment-GH/"
                        className={styles.card}
                    >
                        <h2>GitHub &rarr;</h2>
                        <p>Discover Matrix Development&apos;s development project on GitHub.</p>
                    </a>

                    <a
                        href="https://matrixdev.xyz/discord"
                        className={styles.card}
                    >
                        <h2>Join Us &rarr;</h2>
                        <p>
                            Join our awesome community on Discord!
                        </p>
                    </a>
                </div>
            </main>

            <footer className={styles.footer}>
                <a
                    href="https://vercel.com?utm_source=create-next-app&utm_medium=default-template&utm_campaign=create-next-app"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Powered by{" "}
                    <span className={styles.logo}>
                        <Image src="/vercel.svg" alt="Vercel Logo" width={72} height={16} />
                    </span>
                </a>
            </footer>
        </div>
    );
};

export default Home;
