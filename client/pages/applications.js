import React, { Component, Fragment } from "react";

import Bacgkround1 from "../components/svg/backgrounds/background1";
import Header from "../components/header";
import Meta from "../components/meta";
import Nav from "../components/nav";
import Footer from "../components/footer";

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

                    <div className="mt-96 pb-8 transition duration-500 ease-in-out transform" id="about">
                        <main className="w-11/12 p-8 mx-auto transition duration-500 ease-in-out transform">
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
