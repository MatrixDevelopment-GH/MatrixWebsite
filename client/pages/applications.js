import React, { Component, Fragment } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import Bacgkround1 from "../components/svg/backgrounds/background1";
import Header from "../components/header";
import Link from "next/link";
import Meta from "../components/meta";
import Nav from "../components/nav";
import Footer from "../components/footer";

import { faArrowRight, faCode, faClipboardCheck, faQuestionCircle, faHammer } from "@fortawesome/free-solid-svg-icons";

import styles from "../styles/Applications.module.css";

export default class Applications extends Component {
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
                <Meta page="Applications" description="Want to be part our awesome team here at Matrix Development? Now here's your chance! We've got a diverse variety of roles to work in so you can contribute to our awesome organization and get to know fellow members better." imageSource="https://cdn.discordapp.com/attachments/891115206338555935/894020157775683684/MatrixBanner.jpg" />

                <main>
                    <Bacgkround1 />
                    <Nav page="applications" user={this.state.user} />
                    <Header page="Applications" startOfDescription="Become part of our awesome " highlightedText="team" endOfDescription="." />

                    <section>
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
                                <div className="mb-16 md:mx-20 lg:mx-20 xl:mx-20 2xl:mx-20 text-center">
                                    <span className="text-darkBlue font-bold">Matrix Development Staff Team Applications</span>
                                    <h2 className="text-2xl md:text-4xl lg:text-3xl xl:text-3xl 2xl:text-3xl font-bold mt-5 md:mt-0 lg:mt-0 xl:mt-0 2xl:mt-0">We&apos;ve got a diverse variety of departments for you to choose from.</h2>
                                </div>

                                <div className="flex flex-wrap mx-4">
                                    <div className="mb-12 lg:mb-0 w-full md:w-1/2 lg:w-1/4 px-4 transition duration-500 ease-in-out transform hover:-translate-y-3">
                                        <span className="mb-4 md:mb-6 inline-block bg-blue-100 p-3 text-blue-600 rounded">
                                            <svg className="w-8 h-8" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                                <FontAwesomeIcon icon={faCode} />
                                            </svg>
                                        </span>
                                        <h4 className="mb-4 text-2xl font-bold font-heading">Development</h4>
                                        <p className="text-gray-500 leading-loose">Join our diverse team of experienced bot, app, website and game developers from across the world and learn new skills and languages along the way.</p>
                                    </div>

                                    <div className="mb-12 lg:mb-0 w-full md:w-1/2 lg:w-1/4 px-4 transition duration-500 ease-in-out transform hover:-translate-y-3">
                                        <span className="mb-4 md:mb-6 inline-block bg-blue-100 p-3 text-blue-600 rounded">
                                            <svg className="w-8 h-8" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                                <FontAwesomeIcon icon={faClipboardCheck} />
                                            </svg>
                                        </span>
                                        <h4 className="mb-4 text-2xl font-bold font-heading">Supervision</h4>
                                        <p className="text-gray-500 leading-loose">Join our experienced and global management team and become a manager for the group. We'll definitely make it worth the time and effort you put in.</p>
                                    </div>

                                    <div className="mb-12 lg:mb-0 w-full md:w-1/2 lg:w-1/4 px-4 transition duration-500 ease-in-out transform hover:-translate-y-3">
                                        <span className="mb-4 md:mb-6 inline-block bg-blue-100 p-3 text-blue-600 rounded">
                                            <svg className="w-8 h-8" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <FontAwesomeIcon icon={faQuestionCircle} />
                                            </svg>
                                        </span>
                                        <h4 className="mb-4 text-2xl font-bold font-heading">Support</h4>
                                        <p className="text-gray-500 leading-loose">Feel free to join our esteemed and kind support team. These guys are experienced individuals with training in helping people with any background. You'll definitely get to participate in a lot of unique situations and encounter all kinds of people.</p>
                                    </div>

                                    <div className="w-full md:w-1/2 lg:w-1/4 px-4 transition duration-500 ease-in-out transform hover:-translate-y-3">
                                        <span className="mb-4 md:mb-6 inline-block bg-blue-100 p-3 text-blue-600 rounded">
                                            <svg className="w-8 h-8" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                                <FontAwesomeIcon icon={faHammer} />
                                            </svg>
                                        </span>
                                        <h4 className="mb-4 text-2xl font-bold font-heading">Moderation</h4>
                                        <p className="text-gray-500 leading-loose">Rules are rules. People need to follow them. If you're interested in enforcing our rules then check out our moderation department. They're active, prepared, and trained individuals with the one goal of providing a safe haven for everyone in our server. Don't worry, they're pretty friendly as well.</p>
                                    </div>
                                </div>

                                <div className="text-center mt-10">
                                    <Link href="#applications" passHref>
                                        <button className="self-center place-self-center inline-block px-6 py-2 text-xs font-medium leading-6 text-center text-blue-700 uppercase transition bg-transparent border-2 border-blue-700 rounded-full ripple hover:bg-blue-100 focus:outline-none">
                                            <FontAwesomeIcon icon={faArrowRight} />
                                            &nbsp;
                                            Apply Now
                                        </button>
                                    </Link>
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

                    <div className="transition duration-500 ease-in-out transform" id="applications">
                        <div className="text-center text-3xl md:text-5xl lg:text-5xl xl:text-5xl 2xl:text-5xl">Apply Here</div>
                        <div className="text-center text-xl md:text-2xl lg:text-2xl xl:text-2xl 2xl:text-2xl text-darkBlue mt-5">We&apos;ll get back to you as soon as possible.</div>

                        <main className="w-full md:w-11/12 lg:w-11/12 xl:w-11/12 2xl:w-11/12 px-0 py-8 md:p-8 lg:p-8 xl:p-8 2xl:p-8 mx-auto transition duration-500 ease-in-out transform">
                            <section className="shadow row transition duration-500 ease-in-out transform">
                                <div className="tabs transition duration-500 ease-in-out transform">
                                    <div className={`border-b ${styles.tab}`}>
                                        <div className="border-l-2 border-transparent relative">
                                            <input className="w-full absolute z-10 cursor-pointer opacity-0 h-5 top-6" type="checkbox" id="chck1" />
                                            <header className={`flex justify-between items-center p-5 pl-8 pr-8 cursor-pointer select-none ${styles.tab_label}`} htmlFor="chck1">
                                                <span className="text-grey-darkest font-thin text-xl">
                                                    Developer Application
                                                </span>
                                                <div className={`rounded-full border border-grey w-7 h-7 flex items-center justify-center ${styles.test}`}>
                                                    <svg aria-hidden="true" className="" data-reactid="266" fill="none" height="24" stroke="#606F7B" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
                                                        <polyline points="6 9 12 15 18 9">
                                                        </polyline>
                                                    </svg>
                                                </div>
                                            </header>
                                            <div className={styles.tab_content}>
                                                <div className="pl-8 pr-8 pb-5 text-grey-darkest">
                                                    Coming soon!
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className={`border-b ${styles.tab}`}>
                                        <div className="border-l-2 border-transparent relative">
                                            <input className="w-full absolute z-10 cursor-pointer opacity-0 h-5 top-6" type="checkbox" id="chck2" />
                                            <header className={`flex justify-between items-center p-5 pl-8 pr-8 cursor-pointer select-none ${styles.tab_label}`} htmlFor="chck2">
                                                <span className="text-grey-darkest font-thin text-xl">
                                                    Supervisor Application
                                                </span>
                                                <div className={`rounded-full border border-grey w-7 h-7 flex items-center justify-center ${styles.test}`}>
                                                    <svg aria-hidden="true" className="" data-reactid="266" fill="none" height="24" stroke="#606F7B" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
                                                        <polyline points="6 9 12 15 18 9">
                                                        </polyline>
                                                    </svg>
                                                </div>
                                            </header>
                                            <div className={styles.tab_content}>
                                                <div className="pl-8 pr-8 pb-5 text-grey-darkest">
                                                    Coming soon!
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className={`border-b ${styles.tab}`}>
                                        <div className="border-l-2 border-transparent relative">
                                            <input className="w-full absolute z-10 cursor-pointer opacity-0 h-5 top-6" type="checkbox" id="chck3" />
                                            <header className={`flex justify-between items-center p-5 pl-8 pr-8 cursor-pointer select-none ${styles.tab_label}`} htmlFor="chck3">
                                                <span className="text-grey-darkest font-thin text-xl">
                                                    Support Application
                                                </span>
                                                <div className={`rounded-full border border-grey w-7 h-7 flex items-center justify-center ${styles.test}`}>
                                                    <svg aria-hidden="true" className="" data-reactid="266" fill="none" height="24" stroke="#606F7B" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
                                                        <polyline points="6 9 12 15 18 9">
                                                        </polyline>
                                                    </svg>
                                                </div>
                                            </header>
                                            <div className={styles.tab_content}>
                                                <div className="pl-8 pr-8 pb-5 text-grey-darkest">
                                                    Coming soon!
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className={`border-b ${styles.tab}`}>
                                        <div className="border-l-2 border-transparent relative">
                                            <input className="w-full absolute z-10 cursor-pointer opacity-0 h-5 top-6" type="checkbox" id="chck3" />
                                            <header className={`flex justify-between items-center p-5 pl-8 pr-8 cursor-pointer select-none ${styles.tab_label}`} htmlFor="chck3">
                                                <span className="text-grey-darkest font-thin text-xl">
                                                    Moderator Application
                                                </span>
                                                <div className={`rounded-full border border-grey w-7 h-7 flex items-center justify-center ${styles.test}`}>
                                                    <svg aria-hidden="true" className="" data-reactid="266" fill="none" height="24" stroke="#606F7B" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
                                                        <polyline points="6 9 12 15 18 9">
                                                        </polyline>
                                                    </svg>
                                                </div>
                                            </header>
                                            <div className={styles.tab_content}>
                                                <div className="pl-8 pr-8 pb-5 text-grey-darkest">
                                                    Coming soon!
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className={`border-b ${styles.tab}`}>
                                        <div className="border-l-2 border-transparent relative">
                                            <input className="w-full absolute z-10 cursor-pointer opacity-0 h-5 top-6" type="checkbox" id="chck3" />
                                            <header className={`flex justify-between items-center p-5 pl-8 pr-8 cursor-pointer select-none ${styles.tab_label}`} htmlFor="chck3">
                                                <span className="text-grey-darkest font-thin text-xl">
                                                    D.S.A Application
                                                </span>
                                                <div className={`rounded-full border border-grey w-7 h-7 flex items-center justify-center ${styles.test}`}>
                                                    <svg aria-hidden="true" className="" data-reactid="266" fill="none" height="24" stroke="#606F7B" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
                                                        <polyline points="6 9 12 15 18 9">
                                                        </polyline>
                                                    </svg>
                                                </div>
                                            </header>
                                            <div className={styles.tab_content}>
                                                <div className="pl-8 pr-8 pb-5 text-grey-darkest">
                                                    Coming soon!
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className={`border-b ${styles.tab}`}>
                                        <div className="border-l-2 border-transparent relative">
                                            <input className="w-full absolute z-10 cursor-pointer opacity-0 h-5 top-6" type="checkbox" id="chck3" />
                                            <header className={`flex justify-between items-center p-5 pl-8 pr-8 cursor-pointer select-none ${styles.tab_label}`} htmlFor="chck3">
                                                <span className="text-grey-darkest font-thin text-xl">
                                                    Partnership Application
                                                </span>
                                                <div className={`rounded-full border border-grey w-7 h-7 flex items-center justify-center ${styles.test}`}>
                                                    <svg aria-hidden="true" className="" data-reactid="266" fill="none" height="24" stroke="#606F7B" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
                                                        <polyline points="6 9 12 15 18 9">
                                                        </polyline>
                                                    </svg>
                                                </div>
                                            </header>
                                            <div className={styles.tab_content}>
                                                <div className="pl-8 pr-8 pb-5 text-grey-darkest">
                                                    Coming soon!
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </section>
                        </main>
                    </div>

                    <Footer />
                </main>
            </Fragment>
        );
    };
};
