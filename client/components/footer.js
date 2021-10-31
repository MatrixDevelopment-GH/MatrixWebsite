import React, { Component, Fragment } from "react";

import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";

const loader = ({ src, width, quality }) => {
    return "https://matrix.anodyne8709.repl.co/assets/images/matrix-nobg.png";
};

const secondLoader = ({ src, width, quality }) => {
    return "https://images.dmca.com/Badges/dmca-badge-w100-5x1-02.png?ID=a1980356-4cb7-4a63-84e4-035363ad4545";
};

export default class Footer extends Component {
    render() {
        return (
            <Fragment>
                <Head>
                    <link rel="stylesheet" href="https://demos.creative-tim.com/notus-js/assets/styles/tailwind.css" />
                    <link rel="stylesheet" href="https://demos.creative-tim.com/notus-js/assets/vendor/@fortawesome/fontawesome-free/css/all.min.css" />
                </Head>

            <main className="overflow-hidden w-full mt-0">
                    <footer className="relative pt-8 pb-6 mt-32 w-full">
                        <div className="w-full px-4 bg-white">
                            <div className="flex flex-wrap text-left lg:text-left w-full">
                                <div className="w-full lg:w-6/12 px-4">
                                    <Image src="https://matrix.anodyne8709.repl.co/assets/images/matrix-nobg.png" height={45} width={45} className="fill-current h-8 w-8 mr-2 text-black" alt="Matrix Development logo" loader={loader} />
                                    <h5 className="text-lg mt-2 text-blueGray-600">Matrix Development</h5>
                                    <div className="text-xs mt-2 text-blueGray-600">Developed by Ascendus, Lucaslah, JPG, .Z and Trxppy</div>

                                    <div className="mt-6 lg:mb-0 mb-6">
                                        <a href="https://twitter.com/MatrixDevelopm3" target="_blank" rel="noreferrer">
                                            <button className="transition duration-500 ease-in-out transform hover:-translate-y-3 bg-white text-lightBlue-400 shadow-lg font-normal h-10 w-10 items-center justify-center align-center rounded-full outline-none focus:outline-none mr-2" type="button">
                                                <i className="fab fa-twitter"></i>
                                            </button>
                                        </a>
                                        <a href="https://reddit.com/" target="_blank" rel="noreferrer">
                                            <button className="transition duration-500 ease-in-out transform hover:-translate-y-3 bg-white text-lightBlue-600 shadow-lg font-normal h-10 w-10 items-center justify-center align-center rounded-full outline-none focus:outline-none mr-2" type="button">
                                                <i className="fab fa-reddit"></i>
                                            </button>
                                        </a>
                                        <a href="https://www.instagram.com/official_matrix_development/" target="_blank" rel="noreferrer">
                                            <button className="transition duration-500 ease-in-out transform hover:-translate-y-3 bg-white text-pink-400 shadow-lg font-normal h-10 w-10 items-center justify-center align-center rounded-full outline-none focus:outline-none mr-2" type="button">
                                                <i className="fab fa-instagram"></i>
                                            </button>
                                        </a>
                                        <a href="https://github.com/MatrixDevelopment-GH" target="_blank" rel="noreferrer">
                                            <button className="transition duration-500 ease-in-out transform hover:-translate-y-3 bg-white text-blueGray-800 shadow-lg font-normal h-10 w-10 items-center justify-center align-center rounded-full outline-none focus:outline-none mr-2" type="button">
                                                <i className="fab fa-github"></i>
                                            </button>
                                        </a>
                                    </div>
                                </div>

                                <div className="w-full lg:w-6/12">
                                    <div className="flex flex-wrap items-top mb-6">
                                        <div className="w-full lg:w-4/12 px-4 ml-auto">
                                            <span className="block uppercase text-darkBlue text -sm font-semibold mb-2">Pages</span>
                                            <ul className="list-unstyled">
                                                <li>
                                                    <Link href="/" passHref><p className="text-blueGray-600 hover:text-darkBlue font-semibold block pb-2 text-sm cursor-pointer">Home</p></Link>
                                                </li>
                                                <li>
                                                    <Link href="/about" passHref><p className="text-blueGray-600 hover:text-darkBlue font-semibold block pb-2 text-sm cursor-pointer">About Us</p></Link>
                                                </li>
                                                <li>
                                                    <Link href="/applications" passHref><p className="text-blueGray-600 hover:text-darkBlue font-semibold block pb-2 text-sm cursor-pointer">Applications</p></Link>
                                                </li>
                                                <li>
                                                    <Link href="/partners" passHref><p className="text-blueGray-600 hover:text-darkBlue font-semibold block pb-2 text-sm cursor-pointer">Partners</p></Link>
                                                </li>
                                                <li>
                                                    <Link href="/resources" passHref><p className="text-blueGray-600 hover:text-darkBlue font-semibold block pb-2 text-sm cursor-pointer">Resources</p></Link>
                                                </li>
                                            </ul>
                                        </div>
                                        
                                        <div className="w-full lg:w-4/12 px-4">
                                            <span className="block uppercase text-darkBlue text-sm font-semibold mb-2">Legal</span>
                                            <ul className="list-unstyled">
                                                <li>
                                                    <Link href="/cookies" passHref><p className="text-blueGray-600 hover:text-darkBlue font-semibold block pb-2 text-sm cursor-pointer">Cookie Policy</p></Link>
                                                </li>
                                                <li>
                                                    <Link href="/tos" passHref><p className="text-blueGray-600 hover:text-darkBlue font-semibold block pb-2 text-sm cursor-pointer">Terms Of Service</p></Link>
                                                </li>
                                                <li>
                                                    <Link href="/privacy" passHref><p className="text-blueGray-600 hover:text-darkBlue font-semibold block pb-2 text-sm cursor-pointer">Privacy Policy</p></Link>
                                                </li>
                                                <li>
                                                    <Link href="/disclaimer" passHref><p className="text-blueGray-600 hover:text-darkBlue font-semibold block pb-2 text-sm cursor-pointer">Disclaimer</p></Link>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <hr className="my-6 border-blueGray-300" />
                            <div className="flex flex-wrap flex-column items-center md:justify-between justify-center w-full">
                                <div className="w-full md:w-4/12 px-4 mx-auto text-center">
                                    <div className="text-sm text-blueGray-500 font-semibold py-1">
                                        Copyright ©2021 Matrix Development
                                    </div>
                                </div>
                                <a href="//www.dmca.com/Protection/Status.aspx?ID=a1980356-4cb7-4a63-84e4-035363ad4545" title="DMCA.com Protection Status" className="dmca-badge absolute mr-auto md:ml-4 lg:ml-4 xl:ml-4 2xl:ml-4 mt-20 md:mt-auto lg:mt-auto xl:mt-auto 2xl:mt-auto">
                                    <Image src="https://images.dmca.com/Badges/dmca-badge-w100-5x1-02.png?ID=a1980356-4cb7-4a63-84e4-035363ad4545" alt="DMCA.com Protection Status" height="20%" width="100%" loader={secondLoader} />
                                </a>
                                <Script src="https://images.dmca.com/Badges/DMCABadgeHelper.min.js"></Script>
                            </div>
                        </div>
                    </footer>
                </main>
            </Fragment>
        );
    };
};
