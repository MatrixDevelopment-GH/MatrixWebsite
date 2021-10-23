import React, { Component, Fragment } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import PropTypes from "prop-types";

export default class FeatureCard extends Component {
    constructor({ title, description, icon }) {
        super({ title, description, icon });
    };

    render() {
        return (
            <div className="relative p-4 w-full md:w-1/2 lg:w-1/3 xl:w-1/3 2xl:w-1/3 transition duration-500 ease-in-out transform hover:-translate-y-3">
                <div className="relative flex rounded-lg h-full bg-white shadow-2xl p-8 flex-col">
                    <div className="relative flex items-center mb-3">
                        <div className="hover:bg-darkGrey relative w-8 h-8 mr-3 inline-flex items-center justify-center rounded-full bg-darkBlue hover:bg-darkBlue-300 text-white flex-shrink-0">
                            <FontAwesomeIcon icon={this.props.icon} />
                        </div>
                        <h2 className="hover:text-darkGrey relative text-darkBlue text-base md:text-lg lg:text-lg xl:text-lg 2xl:text-lg title-font font-medium">{this.props.title}</h2>
                    </div>
                    <div className="relative flex-grow">
                        <p className="relative leading-relaxed text-xs md:text-base lg:text-base xl:text-base 2xl:text-base text-darkGrey">{this.props.description}</p>
                    </div>
                </div>
            </div>
        );
    };
};

FeatureCard.propTypes = {
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    icon: PropTypes.object.isRequired
}