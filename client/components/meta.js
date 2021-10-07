import Head from "next/head";
import PropTypes from "prop-types";

/**
 * The meta tag components containing the mtea data for web pages.
 * @param {{ page: string, description: string, imageSource: string }} props
 * @returns 
 */
function Meta({ page, description, imageSource }) {
    return (
        <Head>
            <meta charset="UTF-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            <meta name="title" content="Matrix Development" />
            <meta name="description" content="Welcome to Matrix Development. We're a small group of developers inspired by our love for programming. We pride ourselves on the things we can do in order to make a difference to people across the world. We strive on becoming a popular development group, not for the money but for the reputation it can bring to us and the opportunities we can earn from this." />

            <meta name="theme-color" content="#1779E6" />
            <meta name="apple-mobile-web-app-status-bar-style" content="#1779E6" />
            <meta name="msapplication-navbutton-color" content="#1779E6" />

            <meta property="og:type" content="website" />
            <meta property="og:url" content={`https://matrixdev.xyz/${page.toLowerCase()}`} />
            <meta property="og:title" content={page !== "Home" ? `${page} - Matrix Development` : "Matrix Development - We don't shape reality, we create it."} />
            <meta property="og:description" content={description} />
            <meta property="og:image" content={imageSource} />

            <meta property="twitter:card" content="summary_large_image" />
            <meta property="twitter:url" content={`https://matrixdev.xyz/${page.toLowerCase()}`} />
            <meta property="twitter:title" content={page !== "Home" ? `${page} - Matrix Development` : "Matrix Development - We don't shape reality, we create it."}  />
            <meta property="twitter:description" content={description} />
            <meta property="twitter:image" content={imageSource} />

            <title>{page} - Matrix Development</title>
            <link rel="icon" type="image/png" href="https://matrix.anodyne8709.repl.co/assets/images/matrix-nobg.png" />
            <link rel="shortcut icon" type="image/png" href="https://matrix.anodyne8709.repl.co/assets/images/matrix-nobg.png" />
        </Head>
    );
};

Meta.propTypes = {
    page: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    imageSource: PropTypes.string.isRequired
};

export default Meta;