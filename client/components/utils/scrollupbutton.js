import { Component, Fragment } from "react";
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
            <Fragment>
                {isVisible && (
                    <div className="bottom-24 right-5 fixed flex items-center cursor-pointer rounded-full bg-widgetBlue w-14 h-14 transition duration-700 ease-in-out" style={{ zIndex: 998 }} onClick={() => this.scrollToTop()}>
                        <FontAwesomeIcon icon={faArrowUp} className="m-auto text-white"/>
                    </div>
                )}
            </Fragment>
        );
    };
};
