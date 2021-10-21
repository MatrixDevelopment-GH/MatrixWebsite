import React, { Component, Fragment } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import Bacgkround1 from "../components/svg/backgrounds/background1";
import Footer from "../components/footer";
import Image from "next/image";
import Link from "next/link";
import Meta from "../components/meta";
import Nav from "../components/nav";
import Widget from "@widgetbot/react-embed";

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
                <Meta page="About" description="Learn more about who we are and what we do as an organization. View our current development projects and meet the staff team who makes everything tick." imageSource="https://cdn.discordapp.com/attachments/891115206338555935/894020157775683684/MatrixBanner.jpg" />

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
                            <span className="text-2xl tracking-tight text-darkGrey">Who we are as an <span className="text-darkBlue hover:text-darkGrey">organization</span>.</span>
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

                    <div className="mt-96 pb-8" id="introduction">
                        <div className="w-5/12 ml-20 text-left">
                            <h2 className="text-3xl"><span className="text-darkBlue hover:text-darkGrey">Introduction</span></h2>
                            <p className="mt-4">Welcome to Matrix Development. We&apos;re a small group of developers inspired by our love for programming.
                                We pride ourselves on the things we can do in order to make a difference to people across the world.
                                We strive on becoming a popular development group, not for the money but for the
                                reputation it can bring to us and the opportunities we can earn from this.
                            </p>
                        </div>

                        <div className="w-2/5 ml-auto -mt-64 relative mr-10">
                            {
                                this.state.hasMounted ?
                                    <div className="ml-auto relative mr-40">
                                        <Widget server="755687537753718815" channel="846856416870137887" width={500} height={300} />
                                    </div> :
                                    <div>
                                    </div>
                            }
                        </div>
                    </div>

                    {/*<div className="mt-44 w-full mr-auto">
                        <div className="w-5/12 ml-96 text-right leading-normal">
                            <h2 className="text-3xl"><span className="text-darkBlue hover:text-darkGrey">Services</span></h2>
                            <p className="mt-4 text-base">We offer services regarding backend, frontend and API&apos;s (websites and dashboards; Web Development). We also offer bot-creating services (regarding discord.js or discord.py; Bot Development). We use programming languages like HTML, CSS, PHP, JavaScript, Node.js and Python. To request a service, just open a ticket!</p>
                        </div>
                    </div>*/}

                    <Footer />
                </main>
            </Fragment>
        );
    };
};
