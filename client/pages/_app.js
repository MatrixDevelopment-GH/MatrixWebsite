import React, { Component } from "react";

import Loader from "../components/utils/loader";
import PropTypes from "prop-types";
import ScrollTopButton from "../components/utils/scrollupbutton";

import "../styles/globals.css";
import "tailwindcss/tailwind.css";

import { config } from "@fortawesome/fontawesome-svg-core";
// import { useRouter } from "next/router";
import "@fortawesome/fontawesome-svg-core/styles.css";
config.autoAddCss = false;

export default class App extends Component {
    constructor({ Component, ...pageProps }) {
        super({ Component, ...pageProps });

        this.state = {
            isLoading: false
        };
    };

    async componentDidMount() {
        const result = await import("@widgetbot/crate");
        const Crate = await result.cdn();

        new Crate({
            server: "755687537753718815", // Matrix Development
            channel: "846856416870137887" // #general
        });

        /*
        this.router = useRouter();

        this.router.events.on("routeChangeStart", () => this.setState({ isLoading: true }));
        this.router.events.on("routeChangeComplete", () => this.setState({ isLoading: false }));
        this.router.events.on("routeChangeError", () => this.setState({ isLoading: false }));
        */
    };

    render() {
        return (
            <>
                {this.state.isLoading ? <Loader loading={this.state.isLoading} /> : <><this.props.Component {...this.props.pageProps} /><ScrollTopButton /></>}
            </>
        );
    };
};

App.propTypes = {
    Component: PropTypes.any.isRequired,
    pageProps: PropTypes.any.isRequired
};