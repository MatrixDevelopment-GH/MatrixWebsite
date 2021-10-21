import React, { Component } from "react";

export default class Alert extends Component {
    state = {
        isOpen: true
    };

    render() {
        return (
            <div className="hidden md:block lg:block xl:block 2xl:block flex flex-row flex-wrap justify-center items-center left-1/2 transform -translate-x-1/2 p-8 bg-white bottom-5 hover:shadow-lg rounded-2xl fixed shadow-2xl w-3/5 md:w-3/5 sm:h-32 b-5 transition duration-500 ease-in-out" style={this.state.isOpen ? { zIndex: 999999 } : { display: "none" }}>
                <div className="flex items-center justify-between text-left">
                    <div className="flex items-center">
                        <svg xmlns="http://www.w3.org/2000/svg"
                            className="w-16 h-16 rounded-2xl p-3 border border-blue-100 text-blue-400 bg-blue-50" fill="none"
                            viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                        </svg>
                        <div className="flex flex-col ml-3">
                            <div className="text-xs md:text-sm lg:text-sm xl:text-sm 2xl:text-sm font-medium leading-none">This website is currently in development.</div>
                            <p className="text-xs md:text-sm lg:text-sm xl:text-sm 2xl:text-sm text-gray-600 leading-none mt-1">Some functions may not work as intended as this website is currently in development.</p>
                        </div>
                    </div>
                    <button className="flex-no-shrink bg-red-500 px-5 ml-4 py-2 text-sm shadow-sm hover:shadow-lg font-medium tracking-wider border-2 border-red-500 text-white rounded-full" onClick={() => this.setState({ isOpen: !this.state.isOpen })}>Close</button>
                </div>
            </div>
        );
    };
};