import React, { Component, Fragment } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import Bacgkround1 from "../components/svg/backgrounds/background1";
import Image from "next/image";
import Link from "next/link";
import Meta from "../components/meta";
import Nav from "../components/nav";
import Footer from "../components/footer";

import styles from "../styles/utils.module.css";

import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

export default class Disclaimer extends Component {
    state = {
        hasMounted: false,
        pending: true,
        user: null
    };

    componentDidMount() {
        fetch("https://matrixwebsite.cssudii.tk/api/v1/oauth/details", {
            credentials: "include"
        })
            .then(res => res.json())
            .then(res => {
                if (!res) return this.setState({ pending: false });
                this.setState({
                    pending: false,
                    user: res.user
                });
            })
            .catch(() => this.setState({ pending: false }));

        this.setState(() => {
            return {
                hasMounted: true
            };
        });
    };

    render() {
        return (
            <Fragment>
                <Meta page="Disclaimer" description="View Matrix Development's official disclaimer documentation." imageSource="https://cdn.discordapp.com/attachments/891115206338555935/894020157775683684/MatrixBanner.jpg" />

                <main>
                    <Bacgkround1 />
                    <Nav page="disclaimer" user={this.state.user} />

                    <div className="text-center" id="header">
                        <div className="mt-40" >
                            <Link href="/" passHref>
                                <span className="mt-10"><Image src="https://matrix.anodyne8709.repl.co/assets/images/matrix-nobg.png" height={45} width={45} alt="Matrix Development logo" /></span>
                            </Link>

                            <Link href="/" passHref>
                                <span className={`font-semibold text-4xl tracking-tight text-darkGrey ml-5 ${styles.typewriter}`}>Disclaimer</span>
                            </Link>
                        </div>
                        <div className="mt-3">
                            <span className="text-2xl tracking-tight text-darkGrey">Matrix Development&apos;s official <span className="text-darkBlue hover:text-darkGrey">disclaimer</span> documentation.</span>
                        </div>
                        <div>
                            {this.state.hasMounted ? <button className="mt-5 self-center place-self-center inline-block px-6 py-2 text-xs font-medium leading-6 text-center text-blue-700 uppercase transition bg-transparent border-2 border-blue-700 rounded-full ripple hover:bg-blue-100 focus:outline-none" onClick={() => window.scrollTo({ top: 600, behavior: "smooth" })}>
                                <FontAwesomeIcon icon={faArrowRight} />
                                &nbsp;
                                Learn More
                            </button> :
                                <Link href="#about" passHref>
                                    <button className="mt-5 self-center place-self-center inline-block px-6 py-2 text-xs font-medium leading-6 text-center text-blue-700 uppercase transition bg-transparent border-2 border-blue-700 rounded-full ripple hover:bg-blue-100 focus:outline-none">
                                        <FontAwesomeIcon icon={faArrowRight} />
                                        &nbsp;
                                        Learn More
                                    </button>
                                </Link>
                            }
                        </div>
                    </div>

                    <div className="text-center text-3xl mt-96">
                        <div style={{ borderBottom: "2px solid #eaeaea" }}>
                            <ul className="flex cursor-pointer">
                                <Link href="/cookies" passHref scroll={false}><li className="py-2 px-6 bg-white rounded-t-lg text-gray-500 bg-gray-200 text-base hover:bg-white hover:text-black">Cookies</li></Link>
                                <Link href="/tos" passHref scroll={false}><li className="py-2 px-6 bg-white rounded-t-lg text-gray-500 bg-gray-200 text-base hover:bg-white hover:text-black">Terms Of Service</li></Link>
                                <Link href="/privacy" passHref scroll={false}><li className="py-2 px-6 bg-white rounded-t-lg text-gray-500 bg-gray-200 text-base hover:bg-white hover:text-black">Privacy</li></Link>
                                <Link href="/disclaimer" passHref scroll={false}><li className="py-2 px-6 bg-white rounded-t-lg text-base">Disclaimer</li></Link>
                            </ul>
                            <div className="text-xs text-left mt-10 ml-5">
                                The information provided by Matrix Development on https://matrixdev.xyz is for general informational purposes only. All information on the Site is provided in good faith, however we make no representation or warranty of any kind, express or implied, regarding the accuracy, adequacy, validity, reliability, availability or completeness of any information on the Site. UNDER NO CIRCUMSTANCE SHALL WE HAVE ANY LIABILITY TO YOU FOR ANY LOSS OR DAMAGE OF ANY KIND INCURRED AS A RESULT OF THE USE OF THE SITE OR RELIANCE ON ANY INFORMATION PROVIDED ON THE SITE. YOUR USE OF THE SITE AND YOUR RELIANCE ON ANY INFORMATION ON THE SITE IS SOLELY AT YOUR OWN RISK.
                                <br />
                                <br />
                                EXTERNAL LINKS DISCLAIMER
                                <br />
                                <br />
                                The Site may contain (or you may be sent through the Site) links to other websites or content belonging to or originating from third parties or links to websites and features in banners or other advertising. Such external links are not investigated, monitored, or checked for accuracy, adequacy, validity, reliability, availability or completeness by us. WE DO NOT WARRANT, ENDORSE, GUARANTEE, OR ASSUME RESPONSIBILITY FOR THE ACCURACY OR RELIABILITY OF ANY INFORMATION OFFERED BY THIRD-PARTY WEBSITES LINKED THROUGH THE SITE OR ANY WEBSITE OR FEATURE LINKED IN ANY BANNER OR OTHER ADVERTISING. WE WILL NOT BE A PARTY TO OR IN ANY WAY BE RESPONSIBLE FOR MONITORING ANY TRANSACTION BETWEEN YOU AND THIRD-PARTY PROVIDERS OF PRODUCTS OR SERVICES.
                                <br />  
                                <br />
                                TESTIMONIALS DISCLAIMER
                                <br />
                                <br />
                                The Site may contain testimonials by users of our products and/or services. These testimonials reflect the real-life experiences and opinions of such users. However, the experiences are personal to those particular users, and may not necessarily be representative of all users of our products and/or services. We do not claim, and you should not assume, that all users will have the same experiences. YOUR INDIVIDUAL RESULTS MAY VARY.
                                <br />
                                <br />
                                The testimonials on the Site are submitted in various forms such as text, audio and/or video, and are reviewed by us before being posted. They appear on the Site verbatim as given by the users, except for the correction of grammar or typing errors. Some testimonials may have been shortened for the sake of brevity where the full testimonial contained extraneous information not relevant to the general public.
                                <br />
                                <br />
                                The views and opinions contained in the testimonials belong solely to the individual user and do not reflect our views and opinions. We are not affiliated with users who provide testimonials, and users are not paid or otherwise compensated for their testimonials.
                                <br />
                                <br />
                                <br />
                                <br />
                                <br />
                            </div>
                        </div>
                    </div>

                    <Footer />
                </main>
            </Fragment>
        );
    };
};
