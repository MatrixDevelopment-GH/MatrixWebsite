import { Fragment } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

import Background1 from "../components/svg/backgrounds/background1";
import Head from "next/head";
import Link from "next/link";

import styles from "../styles/500.module.css";

import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

function ErrorPage() {
    return (
        <Fragment>
            <Head>
                <meta name="viewport" content="width=device-width, initial-scale=1.0" />
                <meta name="title" content="Error 500" />
                <meta name="description" content="Whoops! Looks like there's an internal server error. Click here to return back to the home page." />

                <meta name="theme-color" content="#1779E6" />
                <meta name="apple-mobile-web-app-status-bar-style" content="#1779E6" />
                <meta name="msapplication-navbutton-color" content="#1779E6" />

                <title>Error 500 - Internal Server Error</title>
                <link rel="icon" type="image/png" href="https://matrix.anodyne8709.repl.co/assets/images/matrix-nobg.png" />
                <link rel="shortcut icon" type="image/png" href="https://matrix.anodyne8709.repl.co/assets/images/matrix-nobg.png" />
            </Head>

            <main>
                <Background1 />
                <div>
                    <div className={styles["terminal-window"]}>
                        <header>
                            <div className={`${styles.button} ${styles.green}`} />
                            <div className={`${styles.button} ${styles.yellow}`} />
                            <div className={`${styles.button} ${styles.red}`} />
                        </header>
                        <section className={styles.terminal}>
                            <div className={styles.history} />
                            $&nbsp;<span className={styles.prompt} />Accessing restricted files..
                            <br />
                            grabbing files..
                            <br />
                            <br />
                            $&nbsp;500 Internal Error
                            <br />
                            <span className={styles.gray}>An internal server error occurred</span>
                            <br />
                            <br />
                            $&nbsp;Please report this error to an administrator in our <a href="/invite/server" target="_blank" rel="noreferrer" style={{ color: "#0000EE" }}>Discord server</a> or <Link href="/" passHref><span style={{ color: "#0000EE" }}>return back</span></Link> and forget you were here...
                            <span className={styles["typed-cursor"]} />
                        </section>
                    </div>
                </div>
            </main>
        </Fragment>
    );
};

export default ErrorPage;