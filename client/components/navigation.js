import { Component } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import Image from "next/image";
import Link from "next/link";
import PropTypes from "prop-types";

import { faHouseUser, faInfoCircle, faClipboard, faUsers, faWrench, faArrowRight } from "@fortawesome/free-solid-svg-icons";

import styles from "../styles/utils.module.css";

/**
 * A responsive navigation bar component which allows users to navigate the website.
 * @returns 
 */
export default class NavigationBar extends Component {
    constructor({ user, page }) {
        super({ user, page });

        this.state = {
            isOpen: false
        };

        this.toggleCollapse = this.toggleCollapse.bind(this);
    };

    toggleCollapse() {
        this.setState({ isOpen: !this.state.isOpen });
    };

    render() {
        return (
            <nav className="flex items-stretch justify-between flex-wrap bg-teal-500 p-6 sticky top-0 .shadow-2xl">
                <div className="flex items-center flex-shrink-0 text-white mr-6">
                    <Link href="/" passHref><Image src="https://matrix.anodyne8709.repl.co/assets/images/matrix-nobg.png" height={45} width={45} className="fill-current h-8 w-8 mr-2 text-black" alt="Matrix Development logo" /></Link>
                    <Link href="/" passHref><span className="font-semibold text-xl tracking-tight text-darkGrey ml-3">Matrix Development</span></Link>
                </div>
                <div className="block lg:hidden">
                    <button className="flex items-center px-3 py-2 border rounded text-black border-teal-400 hover:text-white hover:border-white">
                        <svg className="fill-current h-3 w-3" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><title>Menu</title><path d="M0 3h20v2H0V3zm0 6h20v2H0V9zm0 6h20v2H0v-2z" /></svg>
                    </button>
                </div>
                <div className="w-full block flex-grow lg:flex lg:items-center lg:w-auto self-center ml-10 relative">
                    <div className="text-sm lg:flex-grow">
                        <Link href="/" passHref>
                            <div className={this.props.page.toLowerCase() === "home" ? `block mt-4 lg:inline-block lg:mt-0 text-darkBlue hover:text-darkBlue mr-8 ${styles.hoverItemHome}` : `block mt-4 lg:inline-block lg:mt-0 text-lightGrey hover:text-darkBlue mr-5 ${styles.hoverItemHome}`}>
                                <FontAwesomeIcon icon={faHouseUser} />
                                <button className="ml-2">Home</button>
                            </div>
                        </Link>
                        <Link href="/404" passHref>
                            <div className={this.props.page.toLowerCase() === "about us" ? `block relative mt-4 lg:inline-block lg:mt-0 text-darkBlue hover:text-darkBlue mr-8 ${styles.hoverItemAbout}` : `block mt-4 lg:inline-block lg:mt-0 text-lightGrey hover:text-darkBlue mr-8 ${styles.hoverItemAbout}`}>
                                <FontAwesomeIcon icon={faInfoCircle} />
                                <button className="ml-2">About Us</button>
                            </div>
                        </Link>
                        <Link href="/404" passHref>
                            <div className={this.props.page.toLowerCase() === "applications" ? `block mt-4 lg:inline-block lg:mt-0 text-darkBlue hover:text-darkBlue mr-8 ${styles.hoverItemApplications}` : `block mt-4 lg:inline-block lg:mt-0 text-lightGrey hover:text-darkBlue mr-8 ${styles.hoverItemApplications}`}>
                                <FontAwesomeIcon icon={faClipboard} />
                                <button className="ml-2">Applications</button>
                            </div>
                        </Link>
                        <Link href="/404" passHref>
                            <div className={this.props.page.toLowerCase() === "partners" ? `block mt-4 lg:inline-block lg:mt-0 text-darkBlue hover:text-darkBlue mr-8 ${styles.hoverItemPartners}` : `block mt-4 lg:inline-block lg:mt-0 text-lightGrey hover:text-darkBlue mr-8 ${styles.hoverItemPartners}`}>
                                <FontAwesomeIcon icon={faUsers} />
                                <button className="ml-2">Partners</button>
                            </div>
                        </Link>
                        <Link href="/404" passHref>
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
                                    <button className="inline-block text-sm px-4 py-2 leading-none border rounded border-darkGrey hover:border-transparent text-darkGrey hover:text-white hover:bg-darkGrey mt-4 lg:mt-0">
                                        <FontAwesomeIcon icon={faArrowRight} className="mr-2" />
                                        Login
                                    </button>
                                </Link>
                                : <button className="inline-block text-sm px-4 py-2 leading-none border rounded border-black hover:border-transparent text-black hover:text-white hover:bg-black mt-4 lg:mt-0" onClick={this.toggleCollapse}>{this.props.user.username}</button>
                        }
                    </div>
                    <div className="absolute right-2 mb-50 py-2 w-32 bg-white rounded-lg shadow-xl hidden object-bottom" style={{ display: this.state.isOpen ? "block" : "none" }}>
                        <Link href="/404" passHref><p className="block px-4 py-2 text-gray-800 hover:bg-indigo-500 hover:text-white">Profile</p></Link>
                        <Link href="/404" passHref><p className="block px-4 py-2 text-gray-800 hover:bg-indigo-500 hover:text-white">Settings</p></Link>
                        <Link href="https://matrixwebsite.cssudii.tk/api/v1/oauth/logout" passHref><p className="block px-4 py-2 text-gray-800 hover:bg-indigo-500 hover:text-white">Logout</p></Link>
                    </div>
                </div>
            </nav>
        );
    };
};

NavigationBar.propTypes = {
    user: PropTypes.object,
    page: PropTypes.string
};