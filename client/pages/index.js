import React, { Component, Fragment } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import Alert from "../components/cards/alert";
import Bacgkround1 from "../components/svg/backgrounds/background1";
import FeatureCard from "../components/cards/feature";
import Footer from "../components/footer";
import Image from "next/image";
import Link from "next/link";
import Meta from "../components/meta";
import Nav from "../components/nav";

import { faArrowRight, faCheck, faClipboard, faTools, faQuestionCircle } from "@fortawesome/free-solid-svg-icons";

import features from "../data/features";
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
                <Meta page="Home" description="Welcome to Matrix Development. We're a small group of developers inspired by our love for programming. We pride ourselves on the things we can do in order to make a difference to people across the world. We strive on becoming a popular development group, not for the money but for the reputation it can bring to us and the opportunities we can earn from this." imageSource="https://cdn.discordapp.com/attachments/891115206338555935/894020157775683684/MatrixBanner.jpg" />

                <main className>
                    <Bacgkround1 />
                    <Nav user={this.state.user} page="Home" />
                    <Alert />

                    <div className="text-center overflow-hidden flex flex-row justify-center çontent-center items-center flex-wrap min-h-screen" id="header">
                        <div className="flex-shrink">
                            <div className="inline-block">
                                <Link href="/" passHref>
                                    <span className="mt-10"><Image src="https://matrix.anodyne8709.repl.co/assets/images/matrix-nobg.png" height={45} width={45} className="sm:h-30 sm:w-30" alt="Matrix Development logo" /></span>
                                </Link>

                                <Link href="/" passHref>
                                    <span className={`font-semibold text-xl md:text-4xl lg:text-4xl xl:text-5xl 2xl:text-5xl tracking-tight text-darkGrey ml-5 transition duration-500 ease-in-out ${styles.typewriter}`}>Matrix Development</span>
                                </Link>
                            </div>
                            <div className="mt-3">
                                <span className="text-sm md:text-2xl lg:text-2xl xl:text-3xl 2xl:text-3xl tracking-tight text-darkGrey transition duration-500 ease-in-out">We don&apos;t <span className="text-darkBlue hover:text-darkGrey">shape</span> reality, we <span className="text-darkBlue hover:text-darkGrey">create</span> it.</span>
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
                                <a href="https://matrixwebsite.cssudii.tk/api/v1/invite/server" target="_blank" rel="noreferrer">
                                    <button className="ml-5 mt-5 self-center place-self-center inline-block px-6 py-2 text-xs font-medium leading-6 text-center text-blue-700 uppercase transition bg-transparent border-2 border-blue-700 rounded-full ripple hover:bg-blue-100 focus:outline-none">
                                        <FontAwesomeIcon icon={faArrowRight} />
                                        &nbsp;
                                        Join Us
                                    </button>
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="inline-flex flex-row flex-wrap justify-center items-center content-center overflow-hidden py-10 min-h-screen overflow-hidden gap-x-20 gap-y-10 left-1/2 -translate-x-1/2" id="about">
                        <div className="flex-1 w-full md:w-5/12 lg:w-5/12 xl:w-5/12 2xl:w-5/12 ml-5 md:ml-20 lg:ml-20 xl:ml-20 2xl:ml-20 text-left">
                            <h2 className="text-xl md:text-3xl lg:text-3xl xl:text-4xl 2xl:text-4xl text-darkGrey">The <span className="text-darkBlue hover:text-darkGrey">organization</span> imagining great things.</h2>
                            <p className="text-xs md:text-base lg:text-base xl:text-lg 2xl:text-lg mt-4">Welcome to Matrix Development. We&apos;re a small group of developers inspired by our love for programming.
                                We pride ourselves on the things we can do in order to make a difference to people across the world.
                                We strive on becoming a popular development group, not for the money but for the
                                reputation it can bring to us and the opportunities we can earn from this.
                            </p>
                        </div>

                        <div className="flex-1 w-96">
                            <div className="flex flex-col flex-wrap justify-center gap-y-5 w-max">
                                <a href="https://matrixwebsite.cssudii.tk/api/v1/invite/server" target="_blank" rel="noreferrer">
                                    <div className="shadow-2xl transition duration-500 ease-in-out transform hover:-translate-y-3" style={{ zIndex: 100 }}>
                                        <div className="widget w-full p-4 xl:p-8 2xl:p-8 rounded bg-white border-l-4 border-blue-400 hover:border-blue-500">
                                            <div className="flex items-center">
                                                <div className="icon w-14 xl:w-20 2xl:w-20 p-3.5 xl:p-5 2xl:p-5 bg-blue-400 text-white rounded-full mr-3 hover:bg-blue-500">
                                                    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                                                    </svg>
                                                </div>
                                                <div className="flex flex-col justify-center">
                                                    <div className="text-sm md:text-sm lg:text-sm xl:text-2xl 2xl:text-2xl">{this.state.guildData !== null ? this.state.guildData.memberCount : "502"} Members</div>
                                                    <div className="text-xs md:text-xs lg:text-xs xl:text-lg 2xl:text-lg text-gray-400">Who&apos;ve joined us</div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </a>

                                <Link href="/about" passHref>
                                    <div className="shadow-2xl transition duration-500 ease-in-out transform hover:-translate-y-3">
                                        <div className="widget w-full p-4 xl:p-8 2xl:p-8 rounded bg-white border-l-4 border-yellow-400 hover:border-yellow-500">
                                            <div className="flex items-center">
                                                <div className="icon w-14 xl:w-20 2xl:w-20 p-3.5 xl:p-5 2xl:p-5 bg-yellow-400 text-white rounded-full mr-3 hover:bg-yellow-500">
                                                    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                                                    </svg>
                                                </div>
                                                <div className="flex flex-col justify-center">
                                                    <div className="text-sm md:text-sm lg:text-sm xl:text-2xl 2xl:text-2xl">4 Products</div>
                                                    <div className="text-xs md:text-xs lg:text-xs xl:text-lg 2xl:text-lg text-gray-400">Made by us</div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="min-h-screen" id="features" style={{ zIndex: 10 }}>
                        <section className="relative text-gray-600 body-font">
                            <div className="relative container px-5 py-24 mx-auto">
                                <div className="relative flex flex-wrap w-full mb-8">
                                    <div className="w-full mb-6 lg:mb-0 text-center">
                                        <h1 className="text-2xl md:text-4xl lg:text-4xl xl:text-4xl 2xl-text-4xl font-medium title-font mb-2 text-gray-900">Features</h1>
                                        <div className="h-1 w-20 bg-darkBlue rounded text-center m-auto hover:bg-darkGrey"></div>
                                    </div>
                                </div>
                                
                                <div className="relative flex flex-auto flex-1 flex-wrap flex-shrink">
                                    {features.map(feature => {
                                        return (
                                            <FeatureCard key={feature.title} title={feature.title} description={feature.description} icon={feature.icon} />
                                        );
                                    })}
                                </div>
                            </div>
                        </section>
                    </div>

                    <div className="text-center overflow-hidden min-h-screen" id="links">
                        <div className="relative flex flex-wrap w-full mb-8">
                            <div className="w-full mb-6 lg:mb-0 text-center">
                                <div className="text-2xl md:text-4xl lg:text-4xl xl:text-4xl 2xl-text-4xl">Links</div>
                                <div className="mt-3 h-1 w-20 bg-darkBlue rounded text-center m-auto hover:bg-darkGrey"></div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 relative text-center m-auto -mt-10">
                            <Link href="https://docs.matrixdev.xyz/" passHref>
                                <div className="text-center m-auto mt-10">
                                    <div className="text-sm md:text-xl lg:text-xl xl:text-xl 2xl:text-xl">Matrix&apos;s Official Documentation</div>
                                    <button className="mt-3 inline-block px-6 py-2 text-xs font-medium leading-6 text-center text-white uppercase transition bg-blue-700 rounded shadow ripple hover:shadow-lg hover:bg-blue-800 focus:outline-none">
                                        <FontAwesomeIcon icon={faClipboard} />&nbsp;Documentation
                                    </button>
                                </div>
                            </Link>
                            <Link href="https://dash.matrixdev.xyz/" passHref>
                                <div className="text-center m-auto mt-10">
                                    <div className="text-sm md:text-xl lg:text-xl xl:text-xl 2xl:text-xl">Matrix&apos;s Official Dashboard</div>
                                    <button className="mt-3 inline-block px-6 py-2 text-xs font-medium leading-6 text-center text-white uppercase transition bg-blue-700 rounded shadow ripple hover:shadow-lg hover:bg-blue-800 focus:outline-none">
                                        <FontAwesomeIcon icon={faTools} />&nbsp;Dashboard
                                    </button>
                                </div>
                            </Link>
                            <Link href="https://matrixdevelopment.statuspage.io/" passHref>
                                <div className="text-center m-auto mt-10">
                                    <div className="text-sm md:text-xl lg:text-xl xl:text-xl 2xl:text-xl">Matrix&apos;s Official Status Page</div>
                                    <button className="mt-3 inline-block px-6 py-2 text-xs font-medium leading-6 text-center text-white uppercase transition bg-blue-700 rounded shadow ripple hover:shadow-lg hover:bg-blue-800 focus:outline-none">
                                        <FontAwesomeIcon icon={faCheck} />&nbsp;Status Page
                                    </button>
                                </div>
                            </Link>
                            <Link href="https://help.matrixdev.xyz/" passHref>
                                <div className="text-center m-auto mt-10">
                                    <div className="text-sm md:text-xl lg:text-xl xl:text-xl 2xl:text-xl">Matrix&apos;s Official Help Desk</div>
                                    <button className="mt-3 inline-block px-6 py-2 text-xs font-medium leading-6 text-center text-white uppercase transition bg-blue-700 rounded shadow ripple hover:shadow-lg hover:bg-blue-800 focus:outline-none">
                                        <FontAwesomeIcon icon={faQuestionCircle} />&nbsp;Help Desk
                                    </button>
                                </div>
                            </Link>
                        </div>
                    </div>

                    <Footer />
                </main>
            </Fragment>
        );
    };
};
