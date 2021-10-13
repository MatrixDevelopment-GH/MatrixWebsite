import React, { Component } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import Image from "next/image";
import Link from "next/link";
import PropTypes from "prop-types";

import { faHouseUser, faInfoCircle, faClipboard, faUsers, faWrench, faArrowRight, faUser, faCog } from "@fortawesome/free-solid-svg-icons";

import styles from "../styles/utils.module.css";

/**
 * A responsive navigation bar component which allows users to navigate the website.
 * @returns 
 */
export default class Nav extends Component {
    constructor({ user, page }) {
        super({ user, page });

        this.state = {
            hasMounted: false,
            mobileMenuIsOpen: true,
            position: 0,
            userOptionsIsOpen: false
        };

        this.toggleMobileCollapse = this.toggleMobileCollapse.bind(this);
        this.toggleUserCollapse = this.toggleUserCollapse.bind(this);
    };

    componentDidMount() {
        document.addEventListener("scroll", (e) => {
            this.setState({ position: document.body.scrollTop });
        });

        this.setState(() => {
            return {
                hasMounted: true
            };
        });
    };

    toggleMobileCollapse() {
        this.setState({ mobileMenuIsOpen: !this.state.mobileMenuIsOpen });
    };

    toggleUserCollapse() {
        this.setState({ userOptionsIsOpen: !this.state.userOptionsIsOpen });
    };

    render() {
        return (
            <nav className={
                this.state.hasMounted ?
                    document.body.scrollTop > 1 || document.documentElement.scrollTop > 1 ?
                        "flex relative mx-auto fixed items-stretch justify-between flex-wrap p-6 sticky top-0 shadow-2xl bg-white transition duration-700 ease-in-out text-center" :
                        "flex relative mx-auto fixed items-stretch justify-between flex-wrap p-6 sticky top-0 transition duration-700 ease-in-out text-center"
                    : "flex relative mx-auto fixed items-stretch justify-between flex-wrap p-6 sticky top-0 shadow-2xl bg-white transition duration-700 ease-in-out text-center"
            } style={{ zIndex: 999 }}>
                <div className="flex items-center flex-shrink-0 text-white mr-6">
                    <Link href="/" passHref>
                        <Image src="https://matrix.anodyne8709.repl.co/assets/images/matrix-nobg.png" height={45} width={45} className="fill-current h-8 w-8 mr-2 text-black" alt="Matrix Development logo" />
                    </Link>
                    <Link href="/" passHref>
                        <span className="font-semibold text-xl tracking-tight text-darkGrey ml-3">Matrix Development</span>
                    </Link>
                </div>
                <div className="absolute right-2 block lg:hidden">
                    <button className="flex items-center px-3 py-2 border rounded text-black hover:text-white hover:border-white" onClick={this.toggleMobileCollapse}>
                        <svg className="fill-current h-3 w-3" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><title>Menu</title><path d="M0 3h20v2H0V3zm0 6h20v2H0V9zm0 6h20v2H0v-2z" /></svg>
                    </button>
                </div>
                <div className="w-full block flex-grow lg:flex lg:items-center lg:w-auto self-center     relative mx-auto space-x-12">
                    <div className="text-sm lg:flex-grow" style={{ display: this.state.mobileMenuIsOpen ? "block" : "none" }}>
                        <Link href="/" passHref>
                            <div className={this.props.page.toLowerCase() === "home" ? `block mt-4 lg:inline-block lg:mt-0 text-darkBlue hover:text-darkBlue mr-8 ${styles.hoverItemHome}` : `block mt-4 lg:inline-block lg:mt-0 text-lightGrey hover:text-darkBlue mr-5 ${styles.hoverItemHome}`}>
                                <FontAwesomeIcon icon={faHouseUser} />
                                <button className="ml-2">Home</button>
                            </div>
                        </Link>
                        <Link href="/about" passHref>
                            <div className={this.props.page.toLowerCase() === "about" ? `block relative mt-4 lg:inline-block lg:mt-0 text-darkBlue hover:text-darkBlue mr-8 ${styles.hoverItemAbout}` : `block mt-4 lg:inline-block lg:mt-0 text-lightGrey hover:text-darkBlue mr-8 ${styles.hoverItemAbout}`}>
                                <FontAwesomeIcon icon={faInfoCircle} />
                                <button className="ml-2">About Us</button>
                            </div>
                        </Link>
                        <Link href="/applications" passHref>
                            <div className={this.props.page.toLowerCase() === "applications" ? `block mt-4 lg:inline-block lg:mt-0 text-darkBlue hover:text-darkBlue mr-8 ${styles.hoverItemApplications}` : `block mt-4 lg:inline-block lg:mt-0 text-lightGrey hover:text-darkBlue mr-8 ${styles.hoverItemApplications}`}>
                                <FontAwesomeIcon icon={faClipboard} />
                                <button className="ml-2">Applications</button>
                            </div>
                        </Link>
                        <Link href="/partners" passHref>
                            <div className={this.props.page.toLowerCase() === "partners" ? `block mt-4 lg:inline-block lg:mt-0 text-darkBlue hover:text-darkBlue mr-8 ${styles.hoverItemPartners}` : `block mt-4 lg:inline-block lg:mt-0 text-lightGrey hover:text-darkBlue mr-8 ${styles.hoverItemPartners}`}>
                                <FontAwesomeIcon icon={faUsers} />
                                <button className="ml-2">Partners</button>
                            </div>
                        </Link>
                        <Link href="/resources" passHref>
                            <div className={this.props.page.toLowerCase() === "resources" ? `block mt-4 lg:inline-block lg:mt-0 text-darkBlue hover:text-darkBlue ${styles.hoverItemResources}` : `block mt-4 lg:inline-block lg:mt-0 text-lightGrey hover:text-darkBlue ${styles.hoverItemResources}`}>
                                <FontAwesomeIcon icon={faWrench} />
                                <button className="ml-2">Resources</button>
                            </div>
                        </Link>
                    </div>
                    <div>
                        {
                            this.props.user === null ?
                                <Link href="https://matrixwebsite.cssudii.tk/api/v1/oauth/login" passHref>
                                    <button className="inline-block text-sm px-4 py-2 leading-none border rounded border-darkGrey hover:border-transparent text-darkGrey hover:text-white hover:bg-darkGrey mt-4 lg:mt-0" style={{ display: this.state.mobileMenuIsOpen ? "block" : "none" }}>
                                        <FontAwesomeIcon icon={faArrowRight} className="mr-2" />
                                        Login
                                    </button>
                                </Link>
                                : <button className="inline-block text-sm px-4 py-2 leading-none border rounded border-black hover:border-transparent text-black hover:text-white hover:bg-black mt-4 lg:mt-0" onClick={this.toggleUserCollapse}>{this.props.user.username}</button>
                        }
                    </div>
                </div>

                <div className="absolute right-2 mt-10 py-2 w-36 bg-white rounded-lg shadow-xl hidden object-bottom text-left" style={{ display: this.state.userOptionsIsOpen ? "block" : "none" }}>
                    <Link href="/404" passHref><p className="text-left block px-4 py-2 text-gray-800 hover:bg-darkBlue hover:text-white"><FontAwesomeIcon icon={faUser} />&nbsp;Profile</p></Link>
                    <Link href="/404" passHref><p className="text-left block px-4 py-2 text-gray-800 hover:bg-darkBlue hover:text-white"><FontAwesomeIcon icon={faCog} />&nbsp;Settings</p></Link>
                    <Link href="https://matrixwebsite.cssudii.tk/api/v1/oauth/logout" passHref><p className="text-left block px-4 py-2 text-gray-800 hover:bg-darkBlue hover:text-white"><FontAwesomeIcon icon={faArrowRight} />&nbsp;Logout</p></Link>
                </div>
            </nav>
        );
    };
};

Nav.propTypes = {
    user: PropTypes.object,
    page: PropTypes.string
};