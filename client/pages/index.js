import Meta from "../components/meta";
import Navigation from "../components/navbar";

import styles from "../styles/Home.module.css";

export default function Home({ user }) {
    return (
        <div className={styles.container}>
            <Meta page="Home" description="Welcome to Matrix Development. We're a small group of developers inspired by our love for programming. We pride ourselves on the things we can do in order to make a difference to people across the world. We strive on becoming a popular development group, not for the money but for the reputation it can bring to us and the opportunities we can earn from this." imageSource="https://cdn.discordapp.com/attachments/891115206338555935/894020157775683684/MatrixBanner.jpg" />

            <main className={styles.main}>
                <Navigation user={user}/>

                <h1 className={styles.title}>
                    Welcome to <a href="https://matrixdev.xyz">Matrix Development!</a>
                </h1>

                <p className={styles.description}>
                    Get started by editing{' '}
                    <code className={styles.code}>pages/index.js</code>
                </p>

                <div className={styles.grid}>
                    <a href="https://nextjs.org/docs" className={styles.card}>
                        <h2>Documentation &rarr;</h2>
                        <p>Find in-depth information about Next.js features and API.</p>
                    </a>

                    <a href="https://nextjs.org/learn" className={styles.card}>
                        <h2>Learn &rarr;</h2>
                        <p>Learn about Next.js in an interactive course with quizzes!</p>
                    </a>

                    <a
                        href="https://github.com/vercel/next.js/tree/master/examples"
                        className={styles.card}
                    >
                        <h2>Examples &rarr;</h2>
                        <p>Discover and deploy boilerplate example Next.js projects.</p>
                    </a>

                    <a
                        href="https://vercel.com/new?utm_source=create-next-app&utm_medium=default-template&utm_campaign=create-next-app"
                        className={styles.card}
                    >
                        <h2>Deploy &rarr;</h2>
                        <p>
                            Instantly deploy your Next.js site to a public URL with Vercel.
                        </p>
                    </a>
                </div>
            </main>
        </div>
    );
};

export async function getServerSideProps() {
    const res = await fetch("http://localhost:8080/api/v1/auth/details", {
        credentials: "include"
    });   
    console.log(res.message);
    const data = await res.json();

    return {
        props: {
            user: data.message
        }
    };
};