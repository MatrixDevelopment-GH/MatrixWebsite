import { Component, Fragment } from "react";

import Bacgkround1 from "../components/svg/backgrounds/background1";
import Image from "next/image";
import Meta from "../components/meta";
import Navigation from "../components/navigation";

export default class Home extends Component {
    state = {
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
                console.log(res.user);
            })
            .catch(() => this.setState({ pending: false }));
    };

    render() {
        if (this.state.pending) {
            return (
                <Fragment>
                    <Meta page="Home" description="Welcome to Matrix Development. We're a small group of developers inspired by our love for programming. We pride ourselves on the things we can do in order to make a difference to people across the world. We strive on becoming a popular development group, not for the money but for the reputation it can bring to us and the opportunities we can earn from this." imageSource="https://cdn.discordapp.com/attachments/891115206338555935/894020157775683684/MatrixBanner.jpg" />

                    <main>
                        <Bacgkround1 />
                        <Navigation user={this.state.user} page="Home" />
                        <div className="text-center">
                            <div className="mt-40" >
                                <span className="mt-10"><Image src="https://matrix.anodyne8709.repl.co/assets/images/matrix-nobg.png" height={45} width={45} alt="Matrix Development logo" /></span>
                                <span className="font-semibold text-4xl tracking-tight text-darkGrey ml-3">Matrix Development</span>
                            </div>
                            <div className="mt-3">
                                <span className="text-2xl tracking-tight text-darkGrey">We don&apos;t shape reality, we create it.</span>
                            </div>
                        </div>
                    </main>
                </Fragment>
            );
        } else if (!this.state.user) {
            return (
                <Fragment>
                    <Meta page="Home" description="Welcome to Matrix Development. We're a small group of developers inspired by our love for programming. We pride ourselves on the things we can do in order to make a difference to people across the world. We strive on becoming a popular development group, not for the money but for the reputation it can bring to us and the opportunities we can earn from this." imageSource="https://cdn.discordapp.com/attachments/891115206338555935/894020157775683684/MatrixBanner.jpg" />

                    <main>
                        <Bacgkround1 />
                        <Navigation user={this.state.user} page="Home" />
                        <div className="text-center">
                            <div className="mt-40" >
                                <span className="mt-10"><Image src="https://matrix.anodyne8709.repl.co/assets/images/matrix-nobg.png" height={45} width={45} alt="Matrix Development logo" /></span>
                                <span className="font-semibold text-4xl tracking-tight text-darkGrey ml-3">Matrix Development</span>
                            </div>
                            <div className="mt-3">
                                <span className="text-2xl tracking-tight text-darkGrey">We don&apos;t shape reality, we create it.</span>
                            </div>
                        </div>
                    </main>
                </Fragment>
            );
        } else {
            return (
                <Fragment>
                    <Meta page="Home" description="Welcome to Matrix Development. We're a small group of developers inspired by our love for programming. We pride ourselves on the things we can do in order to make a difference to people across the world. We strive on becoming a popular development group, not for the money but for the reputation it can bring to us and the opportunities we can earn from this." imageSource="https://cdn.discordapp.com/attachments/891115206338555935/894020157775683684/MatrixBanner.jpg" />

                    <main>
                        <Bacgkround1 />
                        <Navigation user={this.state.user} page="Home" />
                        <div className="text-center">
                            <div className="mt-40" >
                                <span className="mt-10"><Image src="https://matrix.anodyne8709.repl.co/assets/images/matrix-nobg.png" height={45} width={45} alt="Matrix Development logo" /></span>
                                <span className="font-semibold text-4xl tracking-tight text-darkGrey ml-3">Matrix Development</span>
                            </div>
                            <div className="mt-3">
                                <span className="text-2xl tracking-tight text-darkGrey">We don&apos;t shape reality, we create it.</span>
                            </div>
                        </div>
                    </main>
                </Fragment>
            );
        }
    };
};