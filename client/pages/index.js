import React, { Component, Fragment } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import Alert from "../components/alert";
import Bacgkround1 from "../components/svg/backgrounds/background1";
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
                <Meta page="Home" description="Welcome to Matrix Development. We're a small group of developers inspired by our love for programming. We pride ourselves on the things we can do in order to make a difference to people across the world. We strive on becoming a popular development group, not for the money but for the reputation it can bring to us and the opportunities we can earn from this." imageSource="https://cdn.discordapp.com/attachments/891115206338555935/894020157775683684/MatrixBanner.jpg" />

                <main className>
                    <Bacgkround1 />
                    <Nav user={this.state.user} page="Home" />
                    <Alert />

                    <div className="text-center flex-shrink overflow-hidden flex flex-row justify-center çontent-center items-center flex-wrap min-h-screen" id="header">
                        <div>
                            <div>
                                <Link href="/" passHref>
                                    <span className="mt-10"><Image src="https://matrix.anodyne8709.repl.co/assets/images/matrix-nobg.png" height={45} width={45} alt="Matrix Development logo" /></span>
                                </Link>

                                <Link href="/" passHref>
                                    <span className={`font-semibold text-2xl md:text-4xl lg:text-4xl xl:text-4xl 2xl:text-4xl tracking-tight text-darkGrey ml-5 transition duration-500 ease-in-out ${styles.typewriter}`}>Matrix Development</span>
                                </Link>
                            </div>
                            <div className="mt-3">
                                <span className="text-xl md:text-2xl lg:text-2xl xl:text-2xl 2xl:text-2xl tracking-tight text-darkGrey transition duration-500 ease-in-out">We don&apos;t <span className="text-darkBlue hover:text-darkGrey">shape</span> reality, we <span className="text-darkBlue hover:text-darkGrey">create</span> it.</span>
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

                    <div className="overflow-hidden" id="about" style={{ zIndex: "auto" }}>
                        <div className="w-5/12 ml-20 text-left">
                            <h2 className="text-3xl text-darkGrey">The <span className="text-darkBlue hover:text-darkGrey">organization</span> imagining great things.</h2>
                            <p className="mt-4">Welcome to Matrix Development. We&apos;re a small group of developers inspired by our love for programming.
                                We pride ourselves on the things we can do in order to make a difference to people across the world.
                                We strive on becoming a popular development group, not for the money but for the
                                reputation it can bring to us and the opportunities we can earn from this.
                            </p>
                        </div>

                        <a href="https://matrixwebsite.cssudii.tk/api/v1/invite/server" target="_blank" rel="noreferrer">
                            <div className="w-1/5 ml-auto -mt-56 relative mr-40 shadow-2xl transition duration-500 ease-in-out transform hover:-translate-y-3" style={{ zIndex: 100 }}>
                                <div className="widget w-full p-4 rounded bg-white border-l-4 border-blue-400 hover:border-blue-500">
                                    <div className="flex items-center">
                                        <div className="icon w-14 p-3.5 bg-blue-400 text-white rounded-full mr-3 hover:bg-blue-500">
                                            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                                            </svg>
                                        </div>
                                        <div className="flex flex-col justify-center">
                                            <div className="text-lg">{this.state.guildData !== null ? this.state.guildData.memberCount : "502"} Members</div>
                                            <div className="text-sm text-gray-400">Who&apos;ve joined us</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </a>

                        <Link href="/about" passHref>
                            <div className="lg:w-1/5 ml-auto mt-8 relative mr-40 shadow-2xl transition duration-500 ease-in-out transform hover:-translate-y-3">
                                <div className="widget w-full p-4 rounded bg-white border-l-4 border-yellow-400 hover:border-yellow-500">
                                    <div className="flex items-center">
                                        <div className="icon w-14 p-3.5 bg-yellow-400 text-white rounded-full mr-3 hover:bg-yellow-500">
                                            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                                            </svg>
                                        </div>
                                        <div className="flex flex-col justify-center">
                                            <div className="text-lg">4 Products</div>
                                            <div className="text-sm text-gray-400">Made by us</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    </div>

                    <div className="relative h-40 mt-44" id="features" style={{ zIndex: 10 }}>
                        <section className="relative text-gray-600 body-font">
                            <div className="relative container px-5 py-24 mx-auto">
                                <div className="relative flex flex-wrap w-full mb-8">
                                    <div className="w-full mb-6 lg:mb-0 text-center">
                                        <h1 className="sm:text-4xl text-5xl font-medium title-font mb-2 text-gray-900">Features</h1>
                                        <div className="h-1 w-20 bg-darkBlue rounded text-center m-auto hover:bg-darkGrey"></div>
                                    </div>
                                </div>
                                <div className="relative flex flex-wrap -m-4">
                                    <div className="relative p-4 lg:w-1/3 w-1/2 transition duration-500 ease-in-out transform hover:-translate-y-3">
                                        <div className="relative flex rounded-lg h-full bg-white shadow-2xl p-8 flex-col">
                                            <div className="relative flex items-center mb-3">
                                                <div className="hover:bg-darkGrey relative w-8 h-8 mr-3 inline-flex items-center justify-center rounded-full bg-darkBlue hover:bg-darkBlue-300 text-white flex-shrink-0">
                                                    <FontAwesomeIcon icon={faCode} />
                                                </div>
                                                <h2 className="hover:text-darkGrey relative text-darkBlue text-lg title-font font-medium">Active Development</h2>
                                            </div>
                                            <div className="relative flex-grow">
                                                <p className="relative leading-relaxed text-base text-darkGrey">Our Development team is constantly working on all of our active projects. These projects include products being made on Discord and products made on Roblox.</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="relative p-4 lg:w-1/3 w-1/2 transition duration-500 ease-in-out transform hover:-translate-y-3">
                                        <div className="relative flex rounded-lg h-full bg-white shadow-2xl p-8 flex-col">
                                            <div className="relative flex items-center mb-3">
                                                <div className="hover:bg-darkGrey w-8 h-8 mr-3 inline-flex items-center justify-center rounded-full bg-darkBlue text-white flex-shrink-0">
                                                    <FontAwesomeIcon icon={faUser} />
                                                </div>
                                                <h2 className="hover:text-darkGrey relative text-darkBlue text-lg title-font font-medium">Unique Services</h2>
                                            </div>
                                            <div className="relative flex-grow">
                                                <p className="relative leading-relaxed text-base text-lightGrey">We offer several services regarding frontend, backend, API&apos;s, and Discord Bot-creating services. As we continue to expand, we plan on offering more services concerning the platforms we extend across (like Roblox). We use programming languages like HTML, CSS, PHP, JavaScript, Node.JS and Python.</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="relative p-4 lg:w-1/3 w-1/2 transition duration-500 ease-in-out transform hover:-translate-y-3">
                                        <div className="relative flex rounded-lg h-full bg-white shadow-2xl p-8 flex-col">
                                            <div className="relative flex items-center mb-3">
                                                <div className="hover:bg-darkGrey relative w-8 h-8 mr-3 inline-flex items-center justify-center rounded-full bg-darkBlue text-white flex-shrink-0">
                                                    <FontAwesomeIcon icon={faDollarSign} />
                                                </div>
                                                <h2 className="hover:text-darkGrey relative text-darkBlue text-lg title-font font-medium">Affordable Prices</h2>
                                            </div>
                                            <div className="relative flex-grow">
                                                <p className="relative leading-relaxed text-base text-lightGrey">All of our services begin at $5 regardless of how simple it is. Depending on how complex it is, our prices can reach up to $50. We offer services regarding bot development, API&apos;s, backend, frontend, Node.js, HTML, CSS, PHP and Python.</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="p-4 lg:w-1/3 w-1/2 transition duration-500 ease-in-out transform hover:-translate-y-3">
                                        <div className="flex rounded-lg h-full bg-white shadow-2xl p-8 flex-col">
                                            <div className="flex items-center mb-3">
                                                <div className="hover:bg-darkGrey w-8 h-8 mr-3 inline-flex items-center justify-center rounded-full bg-darkBlue hover:bg-darkBlue-300 text-white flex-shrink-0">
                                                    <FontAwesomeIcon icon={faIdCard} />
                                                </div>
                                                <h2 className="hover:text-darkGrey text-darkBlue text-lg title-font font-medium">Efficient Staff Members</h2>
                                            </div>
                                            <div className="flex-grow">
                                                <p className="leading-relaxed text-base text-darkGrey">All of our staff members are active daily and are very experienced when it comes to executing their role and the tasks that come with it.</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="p-4 lg:w-1/3 w-1/2 transition duration-500 ease-in-out transform hover:-translate-y-3">
                                        <div className="flex rounded-lg h-full bg-white shadow-2xl p-8 flex-col">
                                            <div className="flex items-center mb-3">
                                                <div className="hover:bg-darkGrey w-8 h-8 mr-3 inline-flex items-center justify-center rounded-full bg-darkBlue text-white flex-shrink-0">
                                                    <FontAwesomeIcon icon={faCheck} />
                                                </div>
                                                <h2 className="hover:text-darkGrey text-darkBlue text-lg title-font font-medium">Reliable Products</h2>
                                            </div>
                                            <div className="flex-grow">
                                                <p className="leading-relaxed text-base text-lightGrey">All of our products are reliable in terms of safety, security and reliability. We have a status page specifically designed to display the status of our products. They are automated but there may be a delay in changing the status on the status page if one of the components go offline. We will also send alerts through email and on our main website if there is a safety/security threat.</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="p-4 lg:w-1/3 w-1/2 transition duration-500 ease-in-out transform hover:-translate-y-3">
                                        <div className="flex rounded-lg h-full bg-white shadow-2xl p-8 flex-col">
                                            <div className="flex items-center mb-3">
                                                <div className="hover:bg-darkGrey w-8 h-8 mr-3 inline-flex items-center justify-center rounded-full bg-darkBlue text-white flex-shrink-0">
                                                    <FontAwesomeIcon icon={faUserFriends} />
                                                </div>
                                                <h2 className="hover:text-darkGrey text-darkBlue text-lg title-font font-medium">Flexiblity</h2>
                                            </div>
                                            <div className="flex-grow">
                                                <p className="leading-relaxed text-base text-lightGrey">Matrix is extremely flexible when it comes to payment methods and how much someone owes us. If someone can&apos;t pay us in terms of money, then we can offer other forms of payment. However, if those other forms of payment aren&apos;t considered suitable, then we will take action against the user. We will go out of our way and pay our own developers the money they deserve if the customer&apos;s situation is dire and if they can&apos;t pay their due. We do have certain policies made to prevent scamming.</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>
                    </div>

                    <div className="text-center overflow-hidden" id="links" style={{ marginTop: "75rem" }}>
                        <div className="relative flex flex-wrap w-full mb-8">
                            <div className="w-full mb-6 lg:mb-0 text-center">
                                <div className="text-4xl">Links</div>
                                <div className="mt-3 h-1 w-20 bg-darkBlue rounded text-center m-auto hover:bg-darkGrey"></div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 relative text-center m-auto">
                            <Link href="https://docs.matrixdev.xyz/" passHref>
                                <div className="text-center m-auto mt-10">
                                    <div className="text-xl">Matrix&apos;s Official Documentation</div>
                                    <button className="mt-3 inline-block px-6 py-2 text-xs font-medium leading-6 text-center text-white uppercase transition bg-blue-700 rounded shadow ripple hover:shadow-lg hover:bg-blue-800 focus:outline-none">
                                        <FontAwesomeIcon icon={faClipboard} />&nbsp;Documentation
                                    </button>
                                </div>
                            </Link>
                            <Link href="https://dash.matrixdev.xyz/" passHref>
                                <div className="text-center m-auto mt-10">
                                    <div className="text-xl">Matrix&apos;s Official Dashboard</div>
                                    <button className="mt-3 inline-block px-6 py-2 text-xs font-medium leading-6 text-center text-white uppercase transition bg-blue-700 rounded shadow ripple hover:shadow-lg hover:bg-blue-800 focus:outline-none">
                                        <FontAwesomeIcon icon={faTools} />&nbsp;Dashboard
                                    </button>
                                </div>
                            </Link>
                            <Link href="https://matrixdevelopment.statuspage.io/" passHref>
                                <div className="text-center m-auto mt-10">
                                    <div className="text-xl">Matrix&apos;s Official Status Page</div>
                                    <button className="mt-3 inline-block px-6 py-2 text-xs font-medium leading-6 text-center text-white uppercase transition bg-blue-700 rounded shadow ripple hover:shadow-lg hover:bg-blue-800 focus:outline-none">
                                        <FontAwesomeIcon icon={faCheck} />&nbsp;Status Page
                                    </button>
                                </div>
                            </Link>
                            <Link href="https://help.matrixdev.xyz/" passHref>
                                <div className="text-center m-auto mt-10">
                                    <div className="text-xl">Matrix&apos;s Official Help Desk</div>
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
