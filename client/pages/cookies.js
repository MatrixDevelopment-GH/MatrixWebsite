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

export default class CookiePolicy extends Component {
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
                <Meta page="Cookie Policy" description="View Matrix Development's official cookie policy." imageSource="https://cdn.discordapp.com/attachments/891115206338555935/894020157775683684/MatrixBanner.jpg" />

                <main>
                    <Bacgkround1 />
                    <Nav page="cookies" user={this.state.user} />

                    <div className="text-center" id="header">
                        <div className="mt-40" >
                            <Link href="/" passHref>
                                <span className="mt-10"><Image src="https://matrix.anodyne8709.repl.co/assets/images/matrix-nobg.png" height={45} width={45} alt="Matrix Development logo" /></span>
                            </Link>

                            <Link href="/" passHref>
                                <span className={`font-semibold text-4xl tracking-tight text-darkGrey ml-5 ${styles.typewriter}`}>Cookie Policy</span>
                            </Link>
                        </div>
                        <div className="mt-3">
                            <span className="text-2xl tracking-tight text-darkGrey">Matrix Development&apos;s official <span className="text-darkBlue hover:text-darkGrey">cookie policy</span>.</span>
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
                                <Link href="/cookies" passHref scroll={false}><li className="py-2 px-6 bg-white rounded-t-lg text-base">Cookies</li></Link>
                                <Link href="/tos" passHref scroll={false}><li className="py-2 px-6 bg-white rounded-t-lg text-gray-500 bg-gray-200 text-base hover:bg-white hover:text-black">Terms Of Service</li></Link>
                                <Link href="/privacy" passHref scroll={false}><li className="py-2 px-6 bg-white rounded-t-lg text-gray-500 bg-gray-200 text-base hover:bg-white hover:text-black">Privacy</li></Link>
                                <Link href="/disclaimer" passHref scroll={false}><li className="py-2 px-6 bg-white rounded-t-lg text-gray-500 bg-gray-200 text-base hover:bg-white hover:text-black">Disclaimer</li></Link>
                            </ul>
                            <div className="text-xs text-left mt-10 ml-5">
                                This Cookie Policy explains how Matrix Development uses cookies and similar technologies to recognize you when you visit our websites at https://matrixdev.xyz. It explains what these technologies are and why we use them, as well as your rights to control our use of them.
                                <br />
                                <br />
                                In some cases we may use cookies to collect personal information, or that becomes personal information if we combine it with other information.
                                <br />
                                <br />
                                <br />
                                What are cookies?
                                <br />
                                <br />
                                Cookies are small data files that are placed on your computer or mobile device when you visit a website. Cookies are widely used by website owners in order to make their websites work, or to work more efficiently, as well as to provide reporting information.
                                <br />
                                <br />
                                Cookies set by the website owner in this case, Matrix Development are called &quot;first party cookies&quot;. Cookies set by parties other than the website owner are called &quot;third party cookies&quot;. Third party cookies enable third party features or functionality to be provided on or through the website (e.g. like advertising, interactive content and analytics). The parties that set these third party cookies can recognize your computer both when it visits the website in question and also when it visits certain other websites.
                                <br />
                                <br />
                                <br />
                                Why do we use cookies?
                                <br />
                                <br />
                                We use first and third party cookies for several reasons. Some cookies are required for technical reasons in order for our Websites to operate, and we refer to these as &quot;essential&quot; or &quot;strictly necessary&quot; cookies. Other cookies also enable us to track and target the interests of our users to enhance the experience on our Online Properties. Third parties serve cookies through our Websites for advertising, analytics and other purposes. This is described in more detail below.
                                <br />
                                <br />
                                The specific types of first and third party cookies served through our Websites and the purposes they perform are described below (please note that the specific cookies served may vary depending on the specific Online Properties you visit):
                                <br />
                                <br />
                                <br />
                                How can I control cookies?
                                <br />
                                <br />
                                You have the right to decide whether to accept or reject cookies. You can exercise your cookie rights by setting your preferences in the Cookie Consent Manager. The Cookie Consent Manager allows you to select which categories of cookies you accept or reject. Essential cookies cannot be rejected as they are strictly necessary to provide you with services.
                                <br />
                                <br />
                                The Cookie Consent Manager can be found in the notification banner and on our website. If you choose to reject cookies, you may still use our website though your access to some functionality and areas of our website may be restricted. You may also set or amend your web browser controls to accept or refuse cookies. As the means by which you can refuse cookies through your web browser controls vary from browser-to-browser, you should visit your browser&apos;s help menu for more information.
                                <br />
                                <br />
                                In addition, most advertising networks offer you a way to opt out of targeted advertising. If you would like to find out more information, please visit http://www.aboutads.info/choices/ or http://www.youronlinechoices.com.
                                <br />
                                <br />
                                The specific types of first and third party cookies served through our Websites and the purposes they perform are described in the table below (please note that the specific cookies served may vary depending on the specific Online Properties you visit):
                                <br />
                                <br />
                                <br />
                                Essential website cookies:
                                <br />
                                <br />
                                These cookies are strictly necessary to provide you with services available through our Websites and to use some of its features, such as access to secure areas.
                                <br />
                                <br />
                                Name:__tlbcpv
                                Purpose:Used to record unique visitor views of the consent banner.
                                Provider:.termly.io
                                Service:Termly View Service Privacy Policy
                                Country:United States
                                Type:http_cookie
                                Expires in:1 year
                                <br />
                                <br />
                                <br />
                                What about other tracking technologies, like web beacons?
                                <br />
                                <br />
                                Cookies are not the only way to recognize or track visitors to a website. We may use other, similar technologies from time to time, like web beacons (sometimes called &quot;tracking pixels&quot; or &quot;clear gifs&quot;). These are tiny graphics files that contain a unique identifier that enable us to recognize when someone has visited our Websites or opened an e-mail including them. This allows us, for example, to monitor the traffic patterns of users from one page within a website to another, to deliver or communicate with cookies, to understand whether you have come to the website from an online advertisement displayed on a third-party website, to improve site performance, and to measure the success of e-mail marketing campaigns. In many instances, these technologies are reliant on cookies to function properly, and so declining cookies will impair their functioning.
                                <br />
                                <br />
                                <br />
                                Do you use Flash cookies or Local Shared Objects?
                                <br />
                                <br />
                                Websites may also use so-called &quot;Flash Cookies&quot; (also known as Local Shared Objects or &quot;LSOs&quot;) to, among other things, collect and store information about your use of our services, fraud prevention and for other site operations.
                                <br />
                                <br />
                                If you do not want Flash Cookies stored on your computer, you can adjust the settings of your Flash player to block Flash Cookies storage using the tools contained in the Website Storage Settings Panel. You can also control Flash Cookies by going to the Global Storage Settings Panel and following the instructions (which may include instructions that explain, for example, how to delete existing Flash Cookies (referred to &quot;information&quot; on the Macromedia site), how to prevent Flash LSOs from being placed on your computer without your being asked, and (for Flash Player 8 and later) how to block Flash Cookies that are not being delivered by the operator of the page you are on at the time).
                                <br />
                                <br />
                                Please note that setting the Flash Player to restrict or limit acceptance of Flash Cookies may reduce or impede the functionality of some Flash applications, including, potentially, Flash applications used in connection with our services or online content.
                                <br />
                                <br />
                                <br />
                                Do you serve targeted advertising?
                                <br />
                                <br />
                                Third parties may serve cookies on your computer or mobile device to serve advertising through our Websites. These companies may use information about your visits to this and other websites in order to provide relevant advertisements about goods and services that you may be interested in. They may also employ technology that is used to measure the effectiveness of advertisements. This can be accomplished by them using cookies or web beacons to collect information about your visits to this and other sites in order to provide relevant advertisements about goods and services of potential interest to you. The information collected through this process does not enable us or them to identify your name, contact details or other details that directly identify you unless you choose to provide these.
                                <br />
                                <br />
                                <br />
                                How often will you update this Cookie Policy?
                                <br />
                                <br />
                                We may update this Cookie Policy from time to time in order to reflect, for example, changes to the cookies we use or for other operational, legal or regulatory reasons. Please therefore re-visit this Cookie Policy regularly to stay informed about our use of cookies and related technologies.
                                <br />
                                <br />
                                The date at the top of this Cookie Policy indicates when it was last updated.
                                <br />
                                <br />
                                <br />
                                Where can I get further information?
                                <br />
                                <br />
                                If you have any questions about our use of cookies or other technologies, please email us at legal@matrixdev.xyz.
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
