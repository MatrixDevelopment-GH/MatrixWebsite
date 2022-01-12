import React, { Component } from "react";

import Loader from "../components/utils/loader";
import MuteButton from "../components/utils/mutebutton";
import PropTypes, { any } from "prop-types";
import ScrollTopButton from "../components/utils/scrollupbutton";

import "../styles/globals.css";
import "tailwindcss/tailwind.css";

import { config } from "@fortawesome/fontawesome-svg-core";
// import { useRouter } from "next/router";
import "@fortawesome/fontawesome-svg-core/styles.css";
config.autoAddCss = true;

export default class App extends Component {
    constructor({ Component, ...pageProps }) {
        super({ Component, ...pageProps });

        this.state = {
            audioElement: null,
            hasMounted: false,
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

        const audio = document.getElementsByClassName("audio")[0];
        this.setState({ hasMounted: true });
        if (!audio) return;
        this.setState({ audioElement: audio });
        audio.play();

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
                {this.state.isLoading ? <Loader loading={this.state.isLoading} /> : <>
                    <this.props.Component {...this.props.pageProps} />
                    <ScrollTopButton />
                    {/*this.state.hasMounted ? <MuteButton audioElement={this.state.audioElement}>
                        <audio className="audio">
                            <source src="audio/BackgroundMusic.mp3" />
                        </audio>
                    </MuteButton> : <></>*/}
                </>}
            </>
        );
    };
};

App.propTypes = {
    Component: PropTypes.any.isRequired,
    pageProps: PropTypes.any.isRequired
};