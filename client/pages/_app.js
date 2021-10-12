import { Component } from "react";

import Loader from "../components/loader";
import PropTypes from "prop-types";
import ScrollTopButton from "../components/scrollupbutton";

import "../styles/globals.css";
import "tailwindcss/tailwind.css";

import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
config.autoAddCss = false;

export default class App extends Component {
    constructor({ Component, ...pageProps }) {
        super({ Component, ...pageProps });
        this.isLoading = false;
    };

    async componentDidMount() {
        const result = await import("@widgetbot/crate");
        const Crate = await result.cdn();

        new Crate({
            server: "755687537753718815", // Matrix Development
            channel: "846856416870137887" // #general
        });
    };

    render() {
        return (
            <>
                {this.isLoading ? <Loader loading={this.isLoading} /> : <><this.props.Component {...this.props.pageProps} /><ScrollTopButton /></>}
            </>
        );
    };
};

App.propTypes = {
    Component: PropTypes.any.isRequired,
    pageProps: PropTypes.any.isRequired
};