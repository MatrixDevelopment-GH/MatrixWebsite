import React, { Component, Fragment } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import { faVolumeMute } from "@fortawesome/free-solid-svg-icons";

export default class MuteButton extends Component {
    constructor({ children }) {
        super({ children });

        this.state = {
            isMuted: false
        };

        this.handleClick = this.handleClick.bind();
    };
    
    componentDidMount = () => {
        if (this.state.isMuted) {
            children[0].volume = 0;
        } else if (!this.state.isMuted) {
            children[0].volume = 1.0;
        };
    };

    handleClick = () => {
        this.setState({ isMuted: !this.state.isMuted });
    };

    render() {
        return (
            <Fragment>
                <div className="bottom-5 right-15 fixed flex items-center cursor-pointer rounded-full bg-widgetBlue w-14 h-14 transition duration-700 ease-in-out" id="mute-button" style={{ zIndex: 997 }} onClick={() => this.handleClick()}>
                    <FontAwesomeIcon icon={faVolumeMute} className="m-auto text-white"/>
                </div>
            </Fragment>
        );
    };
};