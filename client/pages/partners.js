import React, { Component, Fragment } from "react";

import Bacgkround1 from "../components/svg/backgrounds/background1";
import Header from "../components/header";
import Meta from "../components/meta";
import Nav from "../components/nav";
import PartnerCard from "../components/cards/partner";
import Footer from "../components/footer";

import partners from "../data/partners";

export default class Partners extends Component {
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
                <Meta page="Partners" description="Meet Matrix Development's awesome partners, the people who help us get the big jobs done." imageSource="https://cdn.discordapp.com/attachments/891115206338555935/894020157775683684/MatrixBanner.jpg" />

                <main>
                    <Bacgkround1 />
                    <Nav page="partners" user={this.state.user} />
                    <Header page="Partners" startOfDescription="The " highlightedText="people" endOfDescription=" who help us get the job done." />

                    <div id="partners">
                        <div className="flex flex-wrap flex-column gap-y-20 py-6">
                            {partners.map(partner => {
                                return <PartnerCard key={partner.name} name={partner.name} description={partner.description} features={partner.features} hyperlinks={partner.hyperlinks} imageSource={partner.imageSource} url={partner.url} />
                            })}
                        </div>
                    </div>

                    <Footer />
                </main>
            </Fragment>
        );
    };
};
