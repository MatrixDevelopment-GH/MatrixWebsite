import React, { Component, Fragment } from "react";

import Bacgkround1 from "../components/svg/backgrounds/background1";
import Header from "../components/header";
import LegalTab from "../components/tabs/legal";
import Link from "next/link";
import Meta from "../components/meta";
import Nav from "../components/nav";
import Footer from "../components/footer";
import { fetchOAuthDetails } from "../functions/fetch";

export default class Disclaimer extends Component {
    state = {
        hasMounted: false,
        pending: true,
        user: null
    };

    componentDidMount() {
        fetchOAuthDetails()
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
                <Meta page="Staff List" description="View Matrix Development's official staff list." imageSource="https://cdn.discordapp.com/banners/755687537753718815/a_c8395a94703c418d17c1a709faa50842.gif?size=2048" />

                <main>
                    <Bacgkround1 />
                    <Nav page="staff" user={this.state.user} />
                    <Header page="Staff List" startOfDescription="The" highlightedText="staff list" endOfDescription=" of Matrix Development." />                  

                    <div className="text-center text-3xl mt-10">
                        <div style={{ borderBottom: "2px solid #eaeaea" }}>
                        
                            <div className="text-xs text-left mt-10 ml-5">
                                The following staff list is the latest list and is that of January 31 2022. This is subject to being changed.
                                <br />
                                <br />
                                <font size="25"/> Executive & Assistant Directors
                                <br/>
                                <br/>
                                <b>Executive Director: </b> Trxppy#5537
                                <br />
                                <b>Assistant Director(s): </b> Ascendus#6316, Stryker3k Jnr#0966, lucaslah#9297, Anodyne#8709
                                <br />
                                <br />
                                <font size="25"/> Department Leaders:
                                <br />
                                <b>Lead Manager: </b>Nerf#6417 
                                <b>Lead Developer: </b>Alpaz#0152
                                <b>Lead Legal Advisor: </b>Totally Mustard#8011
                                <b>Lead Moderator: </b>Abnormal Defect#3426
                                <b>Lead Support Agent: </b>DataBase#8984
                                <b>Lead Marketing Agent: </b>Israel.Regardie777#9881
                            </div>
                        </div>
                    </div>

                    <Footer />
                </main>
            </Fragment>
        );
    };
};
