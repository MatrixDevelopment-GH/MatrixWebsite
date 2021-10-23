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

import { faArrowRight, faCheck, faClipboard, faTools, faQuestionCircle, faUserFriends, faWrench, faSmile } from "@fortawesome/free-solid-svg-icons";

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
                console.log(this.state.user);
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

                <main>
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
                                {this.state.hasMounted ? <button className="mt-5 self-center place-self-center inline-block px-6 py-2 text-xs font-medium leading-6 text-center text-blue-700 uppercase transition bg-transparent border-2 border-blue-700 rounded-full ripple hover:bg-blue-100 focus:outline-none" onClick={() => window.scrollTo({ top: 670, behavior: "smooth" })}>
                                    <FontAwesomeIcon icon={faArrowRight} />
                                    &nbsp;
                                    Learn More`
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

                    <section id="about">
                        <div className="skew skew-top mr-for-radius">
                            <svg className="h-8 md:h-12 lg:h-20 w-full text-gray-50" viewBox="0 0 10 10" preserveAspectRatio="none">
                                <polygon fill="currentColor" points="0 0 10 10 0 10" />
                            </svg>
                        </div>
                        <div className="skew skew-top ml-for-radius">
                            <svg className="h-8 md:h-12 lg:h-20 w-full text-gray-50" viewBox="0 0 10 10" preserveAspectRatio="none">
                                <polygon fill="currentColor" points="0 10 10 0 10 10" />
                            </svg>
                        </div>
                        <div className="py-20 bg-gray-50 radius-for-skewed">
                            <div className="container mx-auto px-4">
                                <div className="flex flex-wrap items-center">
                                    <div className="w-full lg:w-1/2 mb-12 lg:mb-0">
                                        <div className="max-w-md lg:mx-auto">
                                            <span className="text-darkBlue font-bold">Welcome to Matrix Development</span>
                                            <h2 className="my-2 text-4xl lg:text-5xl font-bold font-heading">The <span className="text-darkBlue hover:text-darkGrey">community</span> imagining great things.</h2>
                                            <p className="mb-6 text-gray-500 leading-loose">We&apos;re a small group of developers inspired by our love for programming and pride ourselves on the things we can do in order to make a difference across the world. We strive on becoming a popular development group, not for the money but for the reputation it can bring us and the opportunities we can earn.</p>
                                            <ul className="text-gray-500 font-bold">
                                                <li className="flex mb-4">
                                                    <svg className="mr-2 w-6 h-6 text-green-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                                    </svg>
                                                    <span>A community with user-interactive features</span>
                                                </li>
                                                <li className="flex mb-4">
                                                    <svg className="mr-2 w-6 h-6 text-green-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                                    </svg>
                                                    <span>Trusted, experienced server staff</span>
                                                </li>
                                                <li className="flex mb-4">
                                                    <svg className="mr-2 w-6 h-6 text-green-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                                    </svg>
                                                    <span>Cheap and flexible services</span>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                    <div className="w-full lg:w-1/2 flex flex-wrap -mx-4">
                                        <div className="mb-8 lg:mb-0 w-full md:w-1/2 px-4">
                                            <div className="mb-8 py-6 pl-6 pr-4 shadow-xl rounded bg-white transition duration-500 ease-in-out transform hover:-translate-y-3">
                                                <span className="mb-4 inline-block p-3 rounded-lg bg-blue-100">
                                                    <svg className="w-10 h-10 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <FontAwesomeIcon icon={faUserFriends} />
                                                    </svg>
                                                </span>
                                                <h4 className="mb-2 text-2xl font-bold font-heading">{this.state.guildData !== null ? this.state.guildData.memberCount : "537"} Members</h4>
                                                <p className="text-gray-500 leading-loose">A safe, engaging community with user-interactive features.</p>
                                            </div>

                                            <div className="py-6 pl-6 pr-4 shadow-xl rounded bg-white transition duration-500 ease-in-out transform hover:-translate-y-3">
                                                <span className="mb-4 inline-block p-3 rounded-lg bg-blue-100">
                                                    <svg className="w-10 h-10 text-blue-600" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                                        <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
                                                    </svg>
                                                </span>
                                                <h4 className="mb-2 text-2xl font-bold font-heading">Four products</h4>
                                                <p className="text-gray-500 leading-loose">We&apos;ve created several Discord bots and games for our members to use for free.</p>
                                            </div>
                                        </div>

                                        <div className="w-full md:w-1/2 lg:mt-20 px-4">
                                            <div className="mb-8 py-6 pl-6 pr-4 shadow-xl rounded-lg bg-white transition duration-500 ease-in-out transform hover:-translate-y-3">
                                                <span className="mb-4 inline-block p-3 rounded bg-blue-100">
                                                    <svg className="w-10 h-10 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <FontAwesomeIcon icon={faWrench} />
                                                    </svg>
                                                </span>
                                                <h4 className="mb-2 text-2xl font-bold font-heading">Services</h4>
                                                <p className="text-gray-500 leading-loose">We offer services regarding backend, frontend and API&apos;s (web development). We also offer Discord bot development services.</p>
                                            </div>

                                            <div className="py-6 pl-6 pr-4 shadow-xl rounded-lg bg-white transition duration-500 ease-in-out transform hover:-translate-y-3">
                                                <span className="mb-4 inline-block p-3 rounded bg-blue-100">
                                                    <svg className="w-10 h-10 text-blue-600" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                                        <FontAwesomeIcon icon={faSmile} />
                                                    </svg>
                                                </span>
                                                <h4 className="mb-2 text-2xl font-bold font-heading">{this.state.guildData !== null ? this.state.guildData.emojis.length : "151"} Emojis</h4>
                                                <p className="text-gray-500 leading-loose">We have a wide variety of awesome emojis for you to use to express yourself.</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="skew skew-bottom mr-for-radius">
                            <svg className="h-8 md:h-12 lg:h-20 w-full text-gray-50" viewBox="0 0 10 10" preserveAspectRatio="none">
                                <polygon fill="currentColor" points="0 0 10 0 0 10" />
                            </svg>
                        </div>
                        <div className="skew skew-bottom ml-for-radius">
                            <svg className="h-8 md:h-12 lg:h-20 w-full text-gray-50" viewBox="0 0 10 10" preserveAspectRatio="none">
                                <polygon fill="currentColor" points="0 0 10 0 10 10" />
                            </svg>
                        </div>
                    </section>

                    <div className="min-h-screen mt-48" id="features">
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

                    <div className="text-center overflow-hidden min-h-screen mt-10" id="links">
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
