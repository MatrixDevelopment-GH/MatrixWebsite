import React, { Component, Fragment } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import Bacgkround1 from "../components/svg/backgrounds/background1";
import Image from "next/image";
import Link from "next/link";
import Meta from "../components/meta";
import Nav from "../components/nav";
import Footer from "../components/footer";

import styles from "../styles/utils.module.css";

import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

export default class About extends Component {
    state = {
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

        this.setState(() => {
            return {
                hasMounted: true
            };
        });
    };

    render() {
        return (
            <Fragment>
                <Meta page="About" description="Learn more about who we are and what we do as an organization. View our current development projects and meet the staff team who makes everything tick."/>

                <main>
                    <Bacgkround1 />
                    <Nav page="about" user={this.state.user} />

                    <div className="text-center" id="header">
                        <div className="mt-40" >
                            <Link href="/" passHref>
                                <span className="mt-10"><Image src="https://matrix.anodyne8709.repl.co/assets/images/matrix-nobg.png" height={45} width={45} alt="Matrix Development logo" /></span>
                            </Link>

                            <Link href="/" passHref>
                                <span className={`font-semibold text-4xl tracking-tight text-darkGrey ml-5 ${styles.typewriter}`}>About Us</span>
                            </Link>
                        </div>
                        <div className="mt-3">
                            <span className="text-2xl tracking-tight text-darkGrey">Who we are as an <span className="text-darkBlue hover:text-highlightYellow 700">organization</span>.</span>
                        </div>
                        <div>
                            {this.state.hasMounted ? <button className="mt-5 self-center place-self-center inline-block px-6 py-2 text-xs font-medium leading-6 text-center text-blue-700 uppercase transition bg-transparent border-2 border-blue-700 rounded-full ripple hover:bg-blue-100 focus:outline-none" onClick={() => window.scrollTo({ top: 600, behavior: "smooth" })}>
                                <FontAwesomeIcon icon={faArrowRight} />
                                &nbsp;
                                Learn More
                            </button> :
                                <Link href="#about" passHref>
                                    <button className="mt-5 self-center place-self-center inline-block px-6 py-2 text-xs font-medium leading-6 text-center text-blue-700 uppercase transition bg-transparent border-2 border-blue-700 rounded-full ripple hover:bg-blue-100 focus:outline-none">
                                        <FontAwesomeIcon icon={faArrowRight} />
                                        &nbsp;
                                        Learn More
                                    </button>
                                </Link>
                            }
                        </div>
                    </div>

                    <div className="text-center text-3xl mt-96">Content coming soon!</div>

                    <Footer />
                </main>
            </Fragment>
        );
    };
};
