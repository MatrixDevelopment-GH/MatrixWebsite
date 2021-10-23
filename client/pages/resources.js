import React, { Component, Fragment } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import Bacgkround1 from "../components/svg/backgrounds/background1";
import Header from "../components/header";
import Footer from "../components/footer";
import Image from "next/image";
import Link from "next/link";
import Meta from "../components/meta";
import Nav from "../components/nav";

import { faArrowRight, faCode, faUser, faDollarSign, faIdCard, faCheck, faUserFriends, faClipboard, faTools, faQuestionCircle } from "@fortawesome/free-solid-svg-icons";

import styles from "../styles/utils.module.css";

export default class Home extends Component {
    state = {
        guildData: null,
        hasMounted: false,
        pending: true,
        user: null
    };

    componentDidMount() {
        fetch("https://matrixwebsite.cssudii.tk/api/v1/oauth/details", {
            credentials: "include"
        })
            .then(res => res.json())
            .then(res => {
                if (!res) return this.setState({ pending: false });
                this.setState({
                    pending: false,
                    user: res.user
                });
            })
            .catch(() => this.setState({ pending: false }));

        fetch("https://matrixwebsite.cssudii.tk/api/v1/get/server/755687537753718815", {
            credentials: "include"
        })
            .then(res => res.json())
            .then(res => {
                if (!res) return this.setState({ guildData: null });
                this.setState({
                    guildData: res.guild
                });
            })
            .catch(() => this.setState({ guildData: null }));

        this.setState(() => {
            return {
                hasMounted: true
            };
        });
    };

    render() {
        return (
            <Fragment>
                <Meta page="Resources" description="Welcome to the Matrix Develpoment resources page!" imageSource="https://cdn.discordapp.com/attachments/891115206338555935/894020157775683684/MatrixBanner.jpg" />

                <main>
                    <Bacgkround1 />
                    <Nav user={this.state.user} page="Resources" />
                    <Header page="Resources" startOfDescription="Matrix Development's official " highlightedText="resources" endOfDescription="." />    

                    <div className="mt-96 pb-8 text-center text-5xl" id="about">
                        Coming soon!
                    </div>

                    <Footer />
                </main>
            </Fragment>
        );
    };
};
