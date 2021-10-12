import React, { Component, Fragment } from "react";

import Head from "next/head";
import Image from "next/image";
import Link from "next/link";

export default class Footer extends Component {
    constructor(props) {
        super(props);
    };

    render() {
        return (
            <Fragment>
                <Head>
                    <link rel="stylesheet" href="https://demos.creative-tim.com/notus-js/assets/styles/tailwind.css" />
                    <link rel="stylesheet" href="https://demos.creative-tim.com/notus-js/assets/vendor/@fortawesome/fontawesome-free/css/all.min.css" />
                </Head>

                <main>
                    <footer className="relative bg-white pt-8 pb-6 mt-32">
                        <div className="w-full container mx-auto px-4">
                            <div className="flex flex-wrap text-left lg:text-left w-full">
                                <div className="w-full lg:w-6/12 px-4">
                                    <Image src="https://matrix.anodyne8709.repl.co/assets/images/matrix-nobg.png" height={45} width={45} className="fill-current h-8 w-8 mr-2 text-black" alt="Matrix Development logo" />
                                    <h5 className="text-lg mt-0 mt-2 text-blueGray-600">Matrix Development</h5>
                                    <div className="mt-6 lg:mb-0 mb-6">
                                        <Link href="https://twitter.com/MatrixDevelopm3" passHref>
                                            <button className="transition duration-500 ease-in-out transform hover:-translate-y-3 bg-white text-lightBlue-400 shadow-lg font-normal h-10 w-10 items-center justify-center align-center rounded-full outline-none focus:outline-none mr-2" type="button">
                                                <i className="fab fa-twitter"></i>
                                            </button>
                                        </Link>
                                        <Link href="https://reddit.com/" passHref>
                                            <button className="transition duration-500 ease-in-out transform hover:-translate-y-3 bg-white text-lightBlue-600 shadow-lg font-normal h-10 w-10 items-center justify-center align-center rounded-full outline-none focus:outline-none mr-2" type="button">
                                                <i className="fab fa-reddit"></i>
                                            </button>
                                        </Link>
                                        <Link href="https://www.instagram.com/official_matrix_development/" passHref>
                                            <button className="transition duration-500 ease-in-out transform hover:-translate-y-3 bg-white text-pink-400 shadow-lg font-normal h-10 w-10 items-center justify-center align-center rounded-full outline-none focus:outline-none mr-2" type="button">
                                                <i className="fab fa-instagram"></i>
                                            </button>
                                        </Link>
                                        <Link href="https://github.com/MatrixDevelopment-GH" passHref>
                                            <button className="transition duration-500 ease-in-out transform hover:-translate-y-3 bg-white text-blueGray-800 shadow-lg font-normal h-10 w-10 items-center justify-center align-center rounded-full outline-none focus:outline-none mr-2" type="button">
                                                <i className="fab fa-github"></i>
                                            </button>
                                        </Link>
                                    </div>
                                </div>
                                <div className="w-full lg:w-6/12 px-4">
                                    <div className="flex flex-wrap items-top mb-6">
                                        <div className="w-full lg:w-4/12 px-4 ml-auto">
                                            <span className="block uppercase text-darkBlue text-sm font-semibold mb-2">Pages</span>
                                            <ul className="list-unstyled">
                                                <li>
                                                    <Link href="/about" passHref><p className="text-blueGray-600 hover:text-darkBlue font-semibold block pb-2 text-sm" href="https://www.creative-tim.com/presentation?ref=njs-profile">About Us</p></Link>
                                                </li>
                                                <li>
                                                    <Link href="/applications" passHref><p className="text-blueGray-600 hover:text-darkBlue font-semibold block pb-2 text-sm" href="https://blog.creative-tim.com?ref=njs-profile">Applications</p></Link>
                                                </li>
                                                <li>
                                                    <Link href="/partners" passHref><p className="text-blueGray-600 hover:text-darkBlue font-semibold block pb-2 text-sm" href="https://www.github.com/creativetimofficial?ref=njs-profile">Partners</p></Link>
                                                </li>
                                                <li>
                                                    <Link href="/resources" passHref><p className="text-blueGray-600 hover:text-darkBlue font-semibold block pb-2 text-sm" href="https://www.creative-tim.com/bootstrap-themes/free?ref=njs-profile">Resources</p></Link>
                                                </li>
                                            </ul>
                                        </div>
                                        <div className="w-full lg:w-4/12 px-4">
                                            <span className="block uppercase text-darkBlue text-sm font-semibold mb-2">Legal</span>
                                            <ul className="list-unstyled">
                                                <li>
                                                    <Link href="/cookies" passHref><p className="text-blueGray-600 hover:text-darkBlue font-semibold block pb-2 text-sm" href="https://github.com/creativetimofficial/notus-js/blob/main/LICENSE.md?ref=njs-profile">Cookie Policy</p></Link>
                                                </li>
                                                <li>
                                                    <Link href="/terms" passHref><p className="text-blueGray-600 hover:text-darkBlue font-semibold block pb-2 text-sm" href="https://creative-tim.com/terms?ref=njs-profile">Terms &amp; Conditions</p></Link>
                                                </li>
                                                <li>
                                                    <Link href="/privacy" passHref><p className="text-blueGray-600 hover:text-darkBlue font-semibold block pb-2 text-sm" href="https://creative-tim.com/privacy?ref=njs-profile">Privacy Policy</p></Link>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <hr className="my-6 border-blueGray-300" />
                            <div className="flex flex-wrap items-center md:justify-between justify-center w-full">
                                <div className="w-full md:w-4/12 px-4 mx-auto text-center">
                                    <div className="text-sm text-blueGray-500 font-semibold py-1">
                                        Copyright ©2021 Matrix Development. All rights reserved.
                                    </div>
                                </div>
                            </div>
                        </div>
                    </footer>
                </main>
            </Fragment>
        );
    };
};