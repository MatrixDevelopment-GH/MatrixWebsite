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
            <div>
                {isVisible && (
                    <div className="fixed flex items-center cursor-pointer rounded-full bg-darkBlue w-14 h-14 mb-96" onClick={() => this.scrollToTop()}>
                        <FontAwesomeIcon icon={faArrowUp} />
                    </div>
                )}
            </div>
        );
    };
};
