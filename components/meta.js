import { Component } from "react";

import Head from "next/head";
import PropTypes from "prop-types";

/**
 * The meta tag components containing the mtea data for web pages.
 * @returns 
 */
export default class Meta extends Component {
    render() {
        return (
            <Head>
                <meta name="viewport" content="width=device-width, initial-scale=1.0" />
                <meta name="title" content="Matrix Development" />
                <meta name="description" content="Welcome to Matrix Development. We're a small group of developers inspired by our love for programming. We pride ourselves on the things we can do in order to make a difference to people across the world. We strive on becoming a popular development group, not for the money but for the reputation it can bring to us and the opportunities we can earn from this." />

                <meta name="theme-color" content="#1779E6" />
                <meta name="apple-mobile-web-app-status-bar-style" content="#1779E6" />
                <meta name="msapplication-navbutton-color" content="#1779E6" />

                <meta property="og:type" content="website" />
                <meta property="og:url" content={`https://matrixdev.xyz/${this.props.page.toLowerCase()}`} />
                <meta property="og:title" content={this.props.page !== "Home" ? `${this.props.page} - Matrix Development` : "Matrix Development - We don't shape reality, we create it."} />
                <meta property="og:description" content={this.props.description} />
                <meta property="og:image" content={this.props.imageSource} />

                <meta property="twitter:card" content="summary_large_image" />
                <meta property="twitter:url" content={`https://matrixdev.xyz/${this.props.page.toLowerCase()}`} />
                <meta property="twitter:title" content={this.props.page !== "Home" ? `${this.props.page} - Matrix Development` : "Matrix Development - We don't shape reality, we create it."} />
                <meta property="twitter:description" content={this.props.description} />
                <meta property="twitter:image" content={this.props.imageSource} />

                <title>{this.props.page} - Matrix Development</title>
                <link rel="icon" type="image/png" href="https://matrix.anodyne8709.repl.co/assets/images/matrix-nobg.png" />
                <link rel="shortcut icon" type="image/png" href="https://matrix.anodyne8709.repl.co/assets/images/matrix-nobg.png" />

                <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/node-waves@0.7.6/dist/waves.min.css" />
                {/*<Script type="text/javascript" charSet="UTF-8" src="//cdn.cookie-script.com/s/97927b514370336ebd1308019d43e294.js"></Script>*/}

                <meta name="dmca-site-verification" content="dmJKQkliOGNxRjQ2TEtFL3FGMWNyQT090" />
                <script async="async" src="https://arc.io/widget.min.js#E47aGAEg" />

                <script async src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS}`}></script>
            </Head>
        );
    };
};

Meta.propTypes = {
    page: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    imageSource: PropTypes.string.isRequired
};
