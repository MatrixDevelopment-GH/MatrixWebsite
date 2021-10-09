import { Component } from "react";

import Image from "next/image";
import Link from "next/link";
import PropTypes from "prop-types";

/**
 * A responsive navigation bar component which allows users to navigate the website.
 * @returns 
 */
export default class NavigationBar extends Component {
    constructor({ user }) {
        super({ user });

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
            <nav className="flex items-stretch justify-between flex-wrap bg-teal-500 p-6 sticky top-0">
                <div className="flex items-center flex-shrink-0 text-white mr-6">
                    <Link href="/"><Image src="https://matrix.anodyne8709.repl.co/assets/images/matrix-nobg.png" height={45} width={45} className="fill-current h-8 w-8 mr-2 text-black" /></Link>
                    {/*<svg className="fill-current h-8 w-8 mr-2 text-black" width="54" height="54" viewBox="0 0 54 54" preserveAspectRatio="xMidYMid meet"><g transform="translate(0.000000,56.000000) scale(0.100000,-0.100000)" fill="#000000" stroke="none"><path d="M186 377 c-4 -20 0 -59 9 -93 8 -32 15 -83 15 -114 0 -31 6 -62 13 -70 25 -28 -69 50 -102 84 -27 28 -43 36 -69 36 l-34 0 4 -55 c4 -43 11 -62 33 -84 45 -48 64 -52 282 -49 l201 3 -134 150 c-74 83 -152 167 -173 189 l-38 38 -7 -35z" /></g></svg>*/}
                    <span className="font-semibold text-xl tracking-tight text-darkGrey ml-3">Matrix Development</span>
                </div>
                <div className="block lg:hidden">
                    <button className="flex items-center px-3 py-2 border rounded text-black border-teal-400 hover:text-white hover:border-white">
                        <svg className="fill-current h-3 w-3" viewBox="0 0 20 20" xmlns="http://ww  w.w3.org/2000/svg"><title>Menu</title><path d="M0 3h20v2H0V3zm0 6h20v2H0V9zm0 6h20v2H0v-2z" /></svg>
                    </button>
                </div>
                <div className="w-full block flex-grow lg:flex lg:items-center lg:w-auto self-center ml-10">
                    <div className="text-sm lg:flex-grow">
                        <Link href="#responsive-header">
                            <button className="block mt-4 lg:inline-block lg:mt-0 text-lightGrey hover:text-darkBlue mr-6">Home</button>
                        </Link>
                        <Link href="#responsive-header">
                            <button className="block mt-4 lg:inline-block lg:mt-0 text-lightGrey hover:text-darkBlue mr-6">About Us</button>
                        </Link>
                        <Link href="#responsive-header">
                            <button className="block mt-4 lg:inline-block lg:mt-0 text-lightGrey hover:text-darkBlue mr-6">Applications</button>
                        </Link>
                        <Link href="#responsive-header">
                            <button className="block mt-4 lg:inline-block lg:mt-0 text-lightGrey hover:text-darkBlue mr-6">Partners</button>
                        </Link>
                        <Link href="#responsive-header">
                            <button className="block mt-4 lg:inline-block lg:mt-0 text-lightGrey hover:text-darkBlue">Resources</button>
                        </Link>
                    </div>
                    <div>
                        {this.props.user === null ?
                            <Link href  ="http://localhost:8080/api/v1/oauth/login"><button className="inline-block text-sm px-4 py-2 leading-none border rounded border-black hover:border-transparent text-black hover:text-white hover:bg-black mt-4 lg:mt-0">Login</button></Link>
                            : <button className="inline-block text-sm px-4 py-2 leading-none border rounded border-black hover:border-transparent text-black hover:text-white hover:bg-black mt-4 lg:mt-0" onClick={this.toggleCollapse}>{this.props.user.username}</button>
                        }
                    </div>
                    <div className="absolute right-2 mb-50 py-2 w-32 bg-white rounded-lg shadow-xl hidden object-bottom" style={{ display: this.state.isOpen ? "block" : "none" }}>
                        <Link href="#"><p className="block px-4 py-2 text-gray-800 hover:bg-indigo-500 hover:text-white">Profile</p></Link>
                        <Link href="#"><p className="block px-4 py-2 text-gray-800 hover:bg-indigo-500 hover:text-white">Settings</p></Link>
                        <Link href="http://localhost:8080/api/v1/oauth/logout"><p className="block px-4 py-2 text-gray-800 hover:bg-indigo-500 hover:text-white">Logout</p></Link>
                    </div>
                </div>
            </nav>
        );
    };
};

NavigationBar.propTypes = {
    user: PropTypes.object
};