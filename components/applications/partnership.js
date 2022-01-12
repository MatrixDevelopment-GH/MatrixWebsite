import { Component } from "react";
import { fetchServer } from "../../functions/fetch";
import { Webhook } from "../../functions/webhook";

export default class PartnershipApplication extends Component {
    constructor() {
        super();

        this.handleSubmit = this.handleSubmit.bind();
    };

    handleSubmit = (event) => {
        event.preventDefault();

        const lines = [
            `Partnership Application submitted at ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()}.\n\n`,
            `**Email:** ${document.getElementById("partner-email").value}\n`,
            `**Discord:** ${document.getElementById("partner-username").value}\n`,
            `**What position do you hold within your group?:** ${document.getElementById("groupposition").value}]n`,
            `**Why do you want to behold a partnership with Matrix?:** ${document.getElementById("partnershipreason").value}\n`
            `**Do you have any interests with Matrix?:** ${document.getElementById("matrixinterests").value}\n`,
            `**What are the benefits for Matrix to have you as a partner?:** ${document.getElementById("partnershipbenefits").value}\n`,
            `**Does your group have any requirements for a partnership with another group? If your group doesn't have any requirements, then skip this question:** ${document.getElementById("partneredgrouprequirements").value || "N/A"}\n`,
            `**Are you interested in a career within Matrix?:** ${document.getElementById("matrixcareerinterests").value}\n`,
            `**Any questions?:** ${document.getElementById("partner-questions").value || "N/A"}`
        ];

        const message = lines.join("");

        fetchServer()
            .then(res => res.json())
            .then(res => {
                if (!res.members.includes(document.getElementById("partner-userid").value)) return window.alert("You are not in our Discord server.");
                new Webhook().sendPartnership(message);

                return window.alert("Successfully submitted your application! We'll get back to you as soon as possible via Discord.");
            })
            .catch(() => {
                new Webhook().sendPartnership(message);

                return window.alert("Successfully submitted your application! We'll get back to you as soon as possible via Discord.");
            });
    };

    render() {
        return (
            <div className="container items-center px-8">
                <form className="flex flex-col transition duration-500 ease-in-out transform" onSubmit={(event) => this.handleSubmit(event)}>
                    <div className="relative">
                        <label htmlFor="name" className="text-base leading-7 text-blueGray-500">Email*</label>
                        <input type="email" id="partner-email" name="email" placeholder="Your email" required={true} className="w-full px-4 py-2 mt-2 mr-4 text-base text-black transition duration-500 ease-in-out transform rounded-lg bg-gray-100 focus:border-blueGray-500 focus:bg-white focus:outline-none focus:shadow-outline focus:ring-2 ring-offset-current ring-offset-2" />
                    </div>
                    <div className="relative pt-4">
                        <label htmlFor="name" className="text-base leading-7 text-blueGray-500">Discord Username/Tag (DiscordUser#0000)*</label>
                        <input type="text" id="partner-username" name="username" placeholder="Your Discord username/tag" required={true} className="w-full px-4 py-2 mt-2 mr-4 text-base text-black transition duration-500 ease-in-out transform rounded-lg bg-gray-100 focus:border-blueGray-500 focus:bg-white focus:outline-none focus:shadow-outline focus:ring-2 ring-offset-current ring-offset-2" />
                    </div>
                    <div className="relative pt-4">
                        <label htmlFor="userid" className="text-base leading-7 text-blueGray-500">Discord User ID*</label>
                        <input type="text" id="partner-userid" name="userid" placeholder="Your Discord user ID" required={true} className="w-full px-4 py-2 mt-2 mr-4 text-base text-black transition duration-500 ease-in-out transform rounded-lg bg-gray-100 focus:border-blueGray-500 focus:bg-white focus:outline-none focus:shadow-outline focus:ring-2 ring-offset-current ring-offset-2" />
                    </div>
                    <div className="relative pt-4">
                        <label htmlFor="name" className="text-base leading-7 text-blueGray-500">What position do you hold within your group?*</label>
                        <input type="text" id="groupposition" name="groupposition" placeholder="Your answer" required={true} className="w-full px-4 py-2 mt-2 mr-4 text-base text-black transition duration-500 ease-in-out transform rounded-lg bg-gray-100 focus:border-blueGray-500 focus:bg-white focus:outline-none focus:shadow-outline focus:ring-2 ring-offset-current ring-offset-2" />
                    </div>
                    <div className="relative pt-4">
                        <label htmlFor="name" className="text-base leading-7 text-blueGray-500">Why do you want to behold a partnership with Matrix?*</label>
                        <input type="text" id="partnershipreason" name="partnershipreason" placeholder="Your answer" required={true} className="w-full px-4 py-2 mt-2 mr-4 text-base text-black transition duration-500 ease-in-out transform rounded-lg bg-gray-100 focus:border-blueGray-500 focus:bg-white focus:outline-none focus:shadow-outline focus:ring-2 ring-offset-current ring-offset-2" />
                    </div>
                    <div className="relative pt-4">
                        <label htmlFor="name" className="text-base leading-7 text-blueGray-500">Do you have any interests with Matrix?*</label>
                        <input type="text" id="matrixinterests" name="matrixinterests" placeholder="Your answer" required={true} className="w-full px-4 py-2 mt-2 mr-4 text-base text-black transition duration-500 ease-in-out transform rounded-lg bg-gray-100 focus:border-blueGray-500 focus:bg-white focus:outline-none focus:shadow-outline focus:ring-2 ring-offset-current ring-offset-2" />
                    </div>
                    <div className="relative pt-4">
                        <label htmlFor="name" className="text-base leading-7 text-blueGray-500">What are the benefits for Matrix to have you as a partner?*</label>
                        <input type="text" id="partnershipbenefits" name="partnershipbenefits" required={true} placeholder="Your answer" className="w-full px-4 py-2 mt-2 mr-4 text-base text-black transition duration-500 ease-in-out transform rounded-lg bg-gray-100 focus:border-blueGray-500 focus:bg-white focus:outline-none focus:shadow-outline focus:ring-2 ring-offset-current ring-offset-2" />
                    </div>
                    <div className="relative pt-4">
                        <label htmlFor="name" className="text-base leading-7 text-blueGray-500">Does your group have any requirements for a partnership with another group? If your group doesn&apos;t have any requirements, then skip this question.</label>
                        <input type="text" id="partneredgrouprequirements" name="partneredgrouprequirements" placeholder="Your answer" className="w-full px-4 py-2 mt-2 mr-4 text-base text-black transition duration-500 ease-in-out transform rounded-lg bg-gray-100 focus:border-blueGray-500 focus:bg-white focus:outline-none focus:shadow-outline focus:ring-2 ring-offset-current ring-offset-2" />
                    </div>
                    <div className="relative pt-4">
                        <label htmlFor="name" className="text-base leading-7 text-blueGray-500">Are you interested in a career within Matrix?*</label>
                        <input type="text" id="matrixcareerinterests" name="matrixcareerinterests" required={true} placeholder="Your answer" className="w-full px-4 py-2 mt-2 mr-4 text-base text-black transition duration-500 ease-in-out transform rounded-lg bg-gray-100 focus:border-blueGray-500 focus:bg-white focus:outline-none focus:shadow-outline focus:ring-2 ring-offset-current ring-offset-2" />
                    </div>
                    <div className="relative pt-4">
                        <label htmlFor="name" className="text-base leading-7 text-blueGray-500">Submission Date*</label>
                        <input type="date" id="date" name="date" placeholder="name" required={true} className="w-full px-4 py-2 mt-2 mr-4 text-base text-black transition duration-500 ease-in-out transform rounded-lg bg-gray-100 focus:border-blueGray-500 focus:bg-white focus:outline-none focus:shadow-outline focus:ring-2 ring-offset-current ring-offset-2" />
                    </div>
                    <div className="flex flex-wrap mt-4 mb-6 -mx-3">
                        <div className="w-full px-3">
                            <label className="text-base leading-7 text-blueGray-500" htmlFor="description">Any questions?</label>
                            <textarea name="questions" className="w-full h-32 px-4 py-2 mt-2 text-base text-blueGray-500 transition duration-500 ease-in-out transform bg-white border rounded-lg focus:border-blue-500 focus:outline-none focus:shadow-outline focus:ring-2 ring-offset-current ring-offset-2 apearance-none autoexpand" id="partner-questions" type="text" placeholder="Message" />
                        </div>
                    </div>
                    <div className="flex items-center w-80 pt-4 mb-4">
                        <input type="submit" value="Submit Application" className="w-full py-3 text-base text-white transition duration-500 ease-in-out transform bg-blue-600 border-blue-600 rounded-md focus:shadow-outline focus:outline-none focus:ring-2 ring-offset-current ring-offset-2 hover:bg-blue-800" />
                    </div>
                </form>
            </div>
        );
    }
};
