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
                <p className={styles.description}>
                    Get started by editing{" "}
                    <code className={styles.code}>pages/index.tsx</code>
                </p>
            </main>

            <footer className={styles.footer}>
            </footer>
        </div>
    );
};

export default Home;
