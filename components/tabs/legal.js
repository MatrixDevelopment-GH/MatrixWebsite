import React, { Component } from "react";

import Link from "next/link";
import PropTypes from "prop-types";

export default class LegalTab extends Component {
    constructor({ page }) {
        super({ page });
    };

    render() {
        return (
            <ul className="flex flex-wrap flex-row overflow-hidden cursor-pointer">
                <Link href="/cookies" passHref scroll={false}>
                    {
                        this.props.page.toLowerCase() === "cookies" ?
                            <li className="py-2 px-6 bg-white rounded-t-lg text-sm md:text-base lg::text-base xl:text-base 2xl:text-base">Cookies</li> :
                            <li className="py-2 px-6 bg-white rounded-t-lg text-gray-500 bg-gray-200 text-sm md:text-base lg::text-base xl:text-base 2xl:text-base hover:bg-white hover:text-black">Cookies</li>
                    }
                </Link>

                <Link href="/tos" passHref scroll={false}>
                    {
                        this.props.page.toLowerCase() === "tos" ?
                            <li className="py-2 px-6 bg-white rounded-t-lg text-sm md:text-base lg::text-base xl:text-base 2xl:text-base">Terms</li> :
                            <li className="py-2 px-6 bg-white rounded-t-lg text-gray-500 bg-gray-200 text-sm md:text-base lg::text-base xl:text-base 2xl:text-base hover:bg-white hover:text-black">Terms</li>
                    }
                </Link>

                <Link href="/privacy" passHref scroll={false}>
                    {
                        this.props.page.toLowerCase() === "privacy" ?
                            <li className="py-2 px-6 bg-white rounded-t-lg text-sm md:text-base lg::text-base xl:text-base 2xl:text-base">Privacy</li> :
                            <li className="py-2 px-6 bg-white rounded-t-lg text-gray-500 bg-gray-200 text-sm md:text-base lg::text-base xl:text-base 2xl:text-base hover:bg-white hover:text-black">Privacy</li>
                    }
                </Link>

                <Link href="/disclaimer" passHref scroll={false}>
                    {
                        this.props.page.toLowerCase() === "disclaimer" ?
                            <li className="py-2 px-6 bg-white rounded-t-lg text-sm md:text-base lg::text-base xl:text-base 2xl:text-base">Disclaimer</li> :
                            <li className="py-2 px-6 bg-white rounded-t-lg text-gray-500 bg-gray-200 text-sm md:text-base lg::text-base xl:text-base 2xl:text-base hover:bg-white hover:text-black">Disclaimer</li>
                    }
                </Link>
            </ul>
        );
    }
};

LegalTab.propTypes = {
    page: PropTypes.string.isRequired
};