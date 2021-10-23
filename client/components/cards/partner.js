import React, { Component, Fragment } from "react";

import PropTypes from "prop-types";

export default class PartnerCard extends Component {
    constructor({ name, description, features, hyperlinks, imageSource, url }) {
        super({ name, description, features, hyperlinks, imageSource, url });
    };

    render() {
        return (
            <div className="flex bg-white shadow-2xl rounded-lg overflow-hidden w-full mx-10 transition duration-500 ease-in-out transform hover:-translate-y-10">
                <div className="w-1/3 bg-cover" style={{ backgroundImage: `url('${this.props.imageSource}')` }}></div>
                <div className="w-2/3 p-4">
                    <h1 className="text-darkBlue font-bold text-2xl text-left hover:text-darkGrey">{this.props.name}</h1>
                    <p className="mt-2 text-darkGrey text-sm text-left">{this.props.description} {this.props.hyperlinks[0] ? <a href={this.props.hyperlinks[0].url} className="text-darkBlue hover:text-darkGrey" target="_blank" rel="noreferrer">{this.props.hyperlinks[0].text}</a> : null}{this.props.hyperlinks[0] ? "!" : null}</p>
                    <p className="mt-4 text-darkGrey text-sm text-left">Features
                        <br />
                        {this.props.features.map(feature => {
                            return (
                                <Fragment>
                                    <p key={feature}>→ {feature}</p>
                                </Fragment>
                            );
                        })}
                    </p>
                    <div className="flex item-center justify-between mt-3">
                        <a href={this.props.url} target="_blank" rel="noreferrer">
                            <button className="px-3 py-2 bg-darkBlue text-white text-xs font-bold uppercase rounded hover:bg-darkGrey">Visit</button>
                        </a>
                    </div>
                </div>
            </div>
        );
    };
};

PartnerCard.propTypes = {
    name: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    features: PropTypes.array.isRequired,
    hyperlinks: PropTypes.array,
    imageSource: PropTypes.string.isRequired,
    url: PropTypes.string.isRequired
};