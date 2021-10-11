import { Component } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import { faArrowUp } from "@fortawesome/free-solid-svg-icons";

export default class ScrollTopButton extends Component {
    constructor(props) {
        super(props);

        this.state = {
            isVisible: false
        };
    };

    componentDidMount() {
        const scrollComponent = this;
        document.addEventListener("scroll", function (e) {
            scrollComponent.toggleVisibility();
        });
    };

    toggleVisibility() {
        if (window.pageYOffset > 300) {
            this.setState({
                isVisible: true
            });
        } else {
            this.setState({
                isVisible: false
            });
        };
    };

    scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    render() {
        const { isVisible } = this.state;
        return (
            <div className="fixed cursor-pointer rounded-full w-10 h-10">
                {isVisible && (
                    <div onClick={() => this.scrollToTop()}>
                        <FontAwesomeIcon user={faArrowUp} />
                    </div>
                )}
            </div>
        );
    };
};