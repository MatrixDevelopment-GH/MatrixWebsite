import React, { Component, Fragment } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import Bacgkround1 from "../components/svg/backgrounds/background1";
import Image from "next/image";
import Link from "next/link";
import Meta from "../components/meta";
import Nav from "../components/nav";
import PartnerCard from "../components/cards/partner";
import Footer from "../components/footer";

import partners from "../data/partners";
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

                    <div className="text-center overflow-hidden flex flex-row justify-center çontent-center items-center flex-wrap min-h-screen" id="header">
                        <div className="flex-shrink">
                            <div className="inline-block">
                                <Link href="/partners" passHref>
                                    <span className="mt-10"><Image src="https://matrix.anodyne8709.repl.co/assets/images/matrix-nobg.png" height={45} width={45} className="sm:h-30 sm:w-30" alt="Matrix Development logo" /></span>
                                </Link>

                                <Link href="/partners" passHref>
                                    <span className={`font-semibold text-xl md:text-4xl lg:text-4xl xl:text-5xl 2xl:text-5xl tracking-tight text-darkGrey ml-5 transition duration-500 ease-in-out ${styles.typewriter}`}>Partners</span>
                                </Link>
                            </div>
                            <div className="mt-3">
                                <span className="text-sm md:text-2xl lg:text-2xl xl:text-3xl 2xl:text-3xl tracking-tight text-darkGrey transition duration-500 ease-in-out">The <span className="text-darkBlue hover:text-darkGrey">people</span> who help us get the job done.</span>
                            </div>
                            <div>
                                {this.state.hasMounted ? <button className="mt-5 self-center place-self-center inline-block px-6 py-2 text-xs font-medium leading-6 text-center text-blue-700 uppercase transition bg-transparent border-2 border-blue-700 rounded-full ripple hover:bg-blue-100 focus:outline-none" onClick={() => window.scrollTo({ top: 450, behavior: "smooth" })}>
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
                    </div>

                    <div id="partners">
                        <div className="flex flex-wrap flex-column gap-y-20 py-6">
                            {partners.map(partner => {
                                return <PartnerCard key={partner.name} name={partner.name} description={partner.description} features={partner.features} hyperlinks={partner.hyperlinks} imageSource={partner.imageSource} url={partner.url} />
                            })}
                        </div>
                    </div>

                    <Footer />
                </main>
            </Fragment>
        );
    };
};
