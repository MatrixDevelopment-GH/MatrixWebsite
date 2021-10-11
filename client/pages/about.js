import React, { Component, Fragment } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import Bacgkround1 from "../components/svg/backgrounds/background1";
import Image from "next/image";
import Link from "next/link";
import Meta from "../components/meta";
import Navigation from "../components/navigation";
import ScrollTopButton from "../components/scrollupbutton";

import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

import styles from "../styles/utils.module.css";

export default class Home extends Component {
    constructor({ user }) {
        super({ user });
    };

    state = {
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
                console.log(res.user);
            })
            .catch(() => this.setState({ pending: false }));
    };

    render() {
        return (
            <Fragment>
                <Meta page="Home" description="Welcome to Matrix Development. We're a small group of developers inspired by our love for programming. We pride ourselves on the things we can do in order to make a difference to people across the world. We strive on becoming a popular development group, not for the money but for the reputation it can bring to us and the opportunities we can earn from this." imageSource="https://cdn.discordapp.com/attachments/891115206338555935/894020157775683684/MatrixBanner.jpg" />

                <main>
                    <Bacgkround1 />
                    <Navigation user={this.state.user} page="Home" />

                    <div className="text-center">
                        <div className="mt-40" >
                            <Link href="/" passHref>
                                <span className="mt-10"><Image src="https://matrix.anodyne8709.repl.co/assets/images/matrix-nobg.png" height={45} width={45} alt="Matrix Development logo" /></span>
                            </Link>

                            <Link href="/" passHref>
                                <span className={`font-semibold text-4xl tracking-tight text-darkGrey ml-5 ${styles.typewriter}`}>Matrix Development</span>
                            </Link>
                        </div>
                        <div className="mt-3">
                            <span className="text-2xl tracking-tight text-darkGrey">We don&apos;t <span className="text-darkBlue hover:text-darkBlue 700">shape</span> reality, we <span className="text-darkBlue">create</span> it.</span>
                        </div>
                        <div>
                            <Link href="#section-one" passHref>
                                <button className="mt-5 self-center place-self-center inline-block px-6 py-2 text-xs font-medium leading-6 text-center text-blue-700 uppercase transition bg-transparent border-2 border-blue-700 rounded-full ripple hover:bg-blue-100 focus:outline-none">
                                    <FontAwesomeIcon icon={faArrowRight} />
                                    &nbsp;
                                    Learn More
                                </button>
                            </Link>
                            <Link href="https://matrixwebsite.cssudii.tk/api/v1/invite/server" passHref>
                                <button className="ml-5 mt-5 self-center place-self-center inline-block px-6 py-2 text-xs font-medium leading-6 text-center text-blue-700 uppercase transition bg-transparent border-2 border-blue-700 rounded-full ripple hover:bg-blue-100 focus:outline-none">
                                    <FontAwesomeIcon icon={faArrowRight} />
                                    &nbsp;
                                    Join Us
                                </button>
                            </Link>
                        </div>
                    </div>

                    <div className="mt-96 pb-8" id="section-one">
                        <div className="w-5/12 ml-20 text-left">
                            <h2 className="text-3xl text-darkGrey">The <span className="text-darkBlue">community</span> imagining great things.</h2>
                            <p className="mt-4">Welcome to Matrix Development. We&apos;re a small group of developers inspired by our love for programming.
                                We pride ourselves on the things we can do in order to make a difference to people across the world.
                                We strive on becoming a popular development group, not for the money but for the
                                reputation it can bring to us and the opportunities we can earn from this.
                            </p>
                        </div>

                        <div className="w-1/5 ml-auto -mt-56 relative mr-40 shadow-2xl transition duration-500 ease-in-out transform hover:-translate-y-3" style={{ zIndex: 100 }}>
                            <div className="widget w-full p-4 rounded bg-white border-l-4 border-blue-400 hover:border-blue-500">
                                <div className="flex items-center">
                                    <div className="icon w-14 p-3.5 bg-blue-400 text-white rounded-full mr-3 hover:bg-blue-500">
                                        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                                        </svg>
                                    </div>
                                    <div className="flex flex-col justify-center">
                                        <div className="text-lg">502</div>
                                        <div className="text-sm text-gray-400">Members</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="lg:w-1/5 ml-auto mt-8 relative mr-40 shadow-2xl transition duration-500 ease-in-out transform hover:-translate-y-3">
                            <div className="widget w-full p-4 rounded bg-white border-l-4 border-yellow-400 hover:border-yellow-500">
                                <div className="flex items-center">
                                    <div className="icon w-14 p-3.5 bg-yellow-400 text-white rounded-full mr-3 hover:bg-yellow-500">
                                        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                                        </svg>
                                    </div>
                                    <div className="flex flex-col justify-center">
                                        <div className="text-lg">4</div>
                                        <div className="text-sm text-gray-400">Products</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="h-40 text-center mt-44 text-5xl">More content coming soon.</div>

                    <ScrollTopButton />
                </main>
            </Fragment>
        );
    };
};
