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

export default class Partners extends Component {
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
                <Meta page="Partners" description="Meet Matrix Development's awesome partners, the people who help us get the big jobs done." imageSource="https://cdn.discordapp.com/attachments/891115206338555935/894020157775683684/MatrixBanner.jpg" />

                <main>
                    <Bacgkround1 />
                    <Nav page="partners" user={this.state.user} />

                    <div className="text-center" id="header">
                        <div className="mt-40" >
                            <Link href="/" passHref>
                                <span className="mt-10"><Image src="https://matrix.anodyne8709.repl.co/assets/images/matrix-nobg.png" height={45} width={45} alt="Matrix Development logo" /></span>
                            </Link>

                            <Link href="/" passHref>
                                <span className={`font-semibold text-4xl tracking-tight text-darkGrey ml-5 ${styles.typewriter}`}>Partners</span>
                            </Link>
                        </div>
                        <div className="mt-3">
                            <span className="text-2xl tracking-tight text-darkGrey">The <span className="text-darkBlue hover:text-darkGrey">people</span> who help us get the job done.</span>
                        </div>
                        <div>
                            {this.state.hasMounted ? <button className="mt-5 self-center place-self-center inline-block px-6 py-2 text-xs font-medium leading-6 text-center text-blue-700 uppercase transition bg-transparent border-2 border-blue-700 rounded-full ripple hover:bg-blue-100 focus:outline-none" onClick={() => window.scrollTo({ top: 680, behavior: "smooth" })}>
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

                    <div className="text-center text-3xl mt-96 ml-20">
                        <div className="py-6">
                            <div className="flex bg-white shadow-2xl rounded-lg overflow-hidden w-11/12 transition duration-500 ease-in-out transform hover:-translate-y-10">
                                <div className="w-1/3 bg-cover" style={{ backgroundImage: "url('https://cdn.discordapp.com/attachments/874217985210994778/897607599942414356/unknown.png')" }}></div>
                                <div className="w-2/3 p-4">
                                    <h1 className="text-darkBlue font-bold text-2xl text-left hover:text-darkGrey">AnyHost Cloud Solution</h1>
                                    <p className="mt-2 text-darkGrey text-sm text-left">With 99% uptime and as low as $0.50 for an entire month, Anyhost is without doubt a go to solution! Anyhost Cloud Solution intends to deliver quality hosting for a low price. Our servers run on an anycast DNS system meaning our website and your services run in multiple different locations meaning. We have multiple staff members, so feel free to contact us at support@anyhost.cloud or go to our <a className="text-darkBlue hover:text-darkGrey" href="https://anyhost.cloud/contact.html" target="_blank" rel="noreferrer">contact page</a>!</p>
                                    <p className="mt-4 text-darkGrey text-sm text-left">Features
                                        <br />
                                        → Hosting as low as $0.50/month
                                        <br />
                                        → Softaculous Support
                                        <br />
                                        → Fully Featured cPanel
                                        <br />
                                        → No hidden charges
                                        <br />
                                        → No Inode Limits
                                        <br />
                                        → 99% Uptime
                                        <br />
                                        → Free SSL
                                        <br />
                                        → Up to 20GB Free Storage
                                    </p>
                                    <div className="flex item-center justify-between mt-3">
                                        <a href="https://matrixdev.xyz/p/anyhost" target="_blank" rel="noreferrer">
                                            <button className="px-3 py-2 bg-darkBlue text-white text-xs font-bold uppercase rounded hover:bg-darkGrey">Visit</button>
                                        </a>
                                    </div>
                                </div>
                            </div>
                            <div className="flex mt-20 bg-white shadow-2xl rounded-lg overflow-hidden w-11/12 transition duration-500 ease-in-out transform hover:-translate-y-10">
                                <div className="w-1/3 bg-cover" style={{ backgroundImage: "url('https://cdn.discordapp.com/attachments/818020532531625987/892567576297758780/unknown.png')", backgroundPosition: "center" }}></div>
                                <div className="w-2/3 p-4">
                                    <h1 className="text-darkBlue font-bold text-2xl text-left hover:text-darkGrey">JavaScripters</h1>
                                    <p className="mt-2 text-darkGrey text-sm text-left">JavaScripters/ECMAScripters is a place where programmers who use ECMAScript, whether on the client side or the server, and whether they are using native JavaScript, Typescript, or even Coffeescript, can talk, ask questions, and more!</p>
                                    <p className="mt-4 text-darkGrey text-sm text-left">Features
                                        <br />
                                        → A peaceful, sfw environment where everyone is welcome.
                                        <br />
                                        → A cool bot made by the creator of the server (in JavaScript of course).
                                        <br />
                                        → Cool custom emojis to express yourself.
                                        <br />
                                        → A place to ask questions about anything related to ECMAScript or even other programming questions.
                                        <br />
                                        → Games, both programming related and non-programming related (like Among Us).
                                    </p>
                                    <div className="flex item-center justify-between mt-3">
                                        <a href="https://matrixdev.xyz/p/javascripters" target="_blank" rel="noreferrer">
                                            <button className="px-3 py-2 bg-darkBlue text-white text-xs font-bold uppercase rounded hover:bg-darkGrey">Visit</button>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <Footer />
                </main>
            </Fragment>
        );
    };
};
