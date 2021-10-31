import React, { Component, Fragment } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import Image from "next/image";
import Link from "next/link";
import PropTypes from "prop-types";

import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

import util from "../styles/utils.module.css";

const loader = ({ src, width, quality }) => {
    return "https://matrix.anodyne8709.repl.co/assets/images/matrix-nobg.png";
};

export default class Header extends Component {
    constructor({ page, startOfDescription, highlightedText, endOfDescription }) {
        super({ page, startOfDescription, highlightedText, endOfDescription });

        this.legalPages = ["cookie policy", "disclaimer", "privacy policy", "terms of service"];

        this.state = {
            hasMounted: false
        };
    };

    componentDidMount() {
        this.setState({ hasMounted: !this.state.hasMounted });
    };

    render() {
        return (
            <div className="text-center overflow-hidden flex flex-row justify-center çontent-center items-center flex-wrap min-h-screen" id="header">
                <div className="flex-shrink">
                    <div className="inline-block">
                        <Link href="/" passHref>
                            <span className="mt-10"><Image src="https://matrix.anodyne8709.repl.co/assets/images/matrix-nobg.png" height={45} width={45} className="sm:h-30 sm:w-30" alt="Matrix Development logo" loader={loader}/></span>
                        </Link>

                        <Link href="/" passHref>
                            <span className={`font-semibold text-xl md:text-4xl lg:text-4xl xl:text-5xl 2xl:text-5xl tracking-tight text-darkGrey ml-5 transition duration-500 ease-in-out ${util.typewriter}`}>{this.props.page.toLowerCase() === "home" ? "Matrix Development" : this.props.page}</span>
                        </Link>
                    </div>
                    <div className="mt-3">
                        {   
                            this.props.page.toLowerCase() === "home" ?
                            <span className="text-sm md:text-2xl lg:text-2xl xl:text-3xl 2xl:text-3xl tracking-tight text-darkGrey transition duration-500 ease-in-out">We don&apos;t <span className="text-darkBlue hover:text-darkGrey">shape</span> reality, we <span className="text-darkBlue hover:text-darkGrey">create</span> it.</span> :
                            <span className="text-sm md:text-2xl lg:text-2xl xl:text-3xl 2xl:text-3xl tracking-tight text-darkGrey transition duration-500 ease-in-out">{this.props.startOfDescription}<span className="text-darkBlue hover:text-darkGrey">{this.props.highlightedText}</span>{this.props.endOfDescription}</span>
                        }
                    </div>
                    <div>
                        {this.state.hasMounted ? <button className="mt-5 self-center place-self-center inline-block px-6 py-2 text-xs font-medium leading-6 text-center text-blue-700 uppercase transition bg-transparent border-2 border-blue-700 rounded-full ripple hover:bg-blue-100 focus:outline-none" onClick={() => window.scrollTo({ top: this.legalPages.includes(this.props.page.toLowerCase()) ? 500 : 670, behavior: "smooth" })}>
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
                        {
                            this.props.page.toLowerCase() === "home" ?
                                <a href="https://matrixwebsite.cssudii.tk/api/v1/invite/server" target="_blank" rel="noreferrer">
                                    <button className="ml-5 mt-5 self-center place-self-center inline-block px-6 py-2 text-xs font-medium leading-6 text-center text-blue-700 uppercase transition bg-transparent border-2 border-blue-700 rounded-full ripple hover:bg-blue-100 focus:outline-none">
                                        <FontAwesomeIcon icon={faArrowRight} />
                                        &nbsp;
                                        Join Us
                                    </button>
                                </a> :
                                null
                        }
                    </div>
                </div>
            </div>
        );
    };
};

Header.propTypes = {
    page: PropTypes.string.isRequired,
    startOfDescription: PropTypes.string.isRequired,
    highlightedText: PropTypes.string.isRequired,
    endOfDescription: PropTypes.string.isRequired
};