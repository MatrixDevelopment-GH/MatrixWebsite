import { Component } from "react";
import { fetchServer } from "../../functions/fetch";
import { Webhook } from "../../functions/webhook";

export default class ModeratorApplication extends Component {
    constructor() {
        super();

        this.handleSubmit = this.handleSubmit.bind();
    };

    handleSubmit = (event) => {
        event.preventDefault();

        const lines = [
            `Moderator Application submitted at ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()}.\n\n`,
            `**Email:** ${document.getElementById("mod-email").value}\n`,
            `**Discord:** ${document.getElementById("mod-username").value}\n`,
            `**If there was a fight, what would you do?** ${document.getElementById("fightanswer").value}\n`,
            `**What would you do if you encountered a problem?:** ${document.getElementById("problemanswer").value}\n`,
            `**How long have you been in Matrix?:** ${document.getElementById("mod-durationinmatrix").value}\n`,
            `**How experienced are you as a moderator? If you've never been a moderator, then skip this question:** ${document.getElementById("moderationexperience").value || "N/A"}\n`,
            `**How active are you on Discord?:** ${document.getElementById("mod-active").value}\n`,
            `**How good is your grammar?:** ${document.getElementById("mod-grammar").value}\n`,
            `**If your application is accepted, then you will receive an email/message (on Discord) from us. It can take up to two weeks for us to process your application. Messaging our staff members won't make it go any faster. You will also be given an interview (through Discord) at a time of your choosing. When you submit your application, all of our available positions might be filled. Would you like us to hold your application until one of our positions become available?:** ${document.getElementById("mod-applicationhold").value}\n`,
            `**Any questions?:** ${document.getElementById("mod-questions").value || "N/A"}`
        ];

        const message = lines.join("");

        fetchServer()
            .then(res => res.json())
            .then(res => {
                if (!res.members.includes(document.getElementById("mod-userid").value)) return window.alert("You are not in our Discord server.");
                new Webhook().sendModerator(message);

                return window.alert("Successfully submitted your application! We'll get back to you as soon as possible via Discord.");
            })
            .catch(() => {
                new Webhook().sendModerator(message);

                return window.alert("Successfully submitted your application! We'll get back to you as soon as possible via Discord.");
            });
    };

    render() {
        return (
            <div className="container items-center px-8">
                <form className="flex flex-col transition duration-500 ease-in-out transform" onSubmit={(event) => this.handleSubmit(event)}>
                    <div className="relative">
                        <label htmlFor="name" className="text-base leading-7 text-blueGray-500">Email*</label>
                        <input type="email" id="mod-email" name="email" placeholder="Your email" required={true} className="w-full px-4 py-2 mt-2 mr-4 text-base text-black transition duration-500 ease-in-out transform rounded-lg bg-gray-100 focus:border-blueGray-500 focus:bg-white focus:outline-none focus:shadow-outline focus:ring-2 ring-offset-current ring-offset-2" />
                    </div>
                    <div className="relative pt-4">
                        <label htmlFor="name" className="text-base leading-7 text-blueGray-500">Discord Username/Tag (DiscordUser#0000)*</label>
                        <input type="text" id="mod-username" name="username" placeholder="Your Discord username/tag" required={true} className="w-full px-4 py-2 mt-2 mr-4 text-base text-black transition duration-500 ease-in-out transform rounded-lg bg-gray-100 focus:border-blueGray-500 focus:bg-white focus:outline-none focus:shadow-outline focus:ring-2 ring-offset-current ring-offset-2" />
                    </div>
                    <div className="relative pt-4">
                        <label htmlFor="userid" className="text-base leading-7 text-blueGray-500">Discord User ID*</label>
                        <input type="text" id="mod-userid" name="userid" placeholder="Your Discord user ID" required={true} className="w-full px-4 py-2 mt-2 mr-4 text-base text-black transition duration-500 ease-in-out transform rounded-lg bg-gray-100 focus:border-blueGray-500 focus:bg-white focus:outline-none focus:shadow-outline focus:ring-2 ring-offset-current ring-offset-2" />
                    </div>
                    <div className="relative pt-4">
                        <label htmlFor="name" className="text-base leading-7 text-blueGray-500">If there was a fight, what would you do?*</label>
                        <input type="text" id="fightanswer" name="fightanswer" placeholder="Your answer" required={true} className="w-full px-4 py-2 mt-2 mr-4 text-base text-black transition duration-500 ease-in-out transform rounded-lg bg-gray-100 focus:border-blueGray-500 focus:bg-white focus:outline-none focus:shadow-outline focus:ring-2 ring-offset-current ring-offset-2" />
                    </div>
                    <div className="relative pt-4">
                        <label htmlFor="name" className="text-base leading-7 text-blueGray-500">What would you do if you encountered a problem?*</label>
                        <input type="text" id="problemanswer" name="problemanswer" placeholder="Your answer" required={true} className="w-full px-4 py-2 mt-2 mr-4 text-base text-black transition duration-500 ease-in-out transform rounded-lg bg-gray-100 focus:border-blueGray-500 focus:bg-white focus:outline-none focus:shadow-outline focus:ring-2 ring-offset-current ring-offset-2" />
                    </div>
                    <div className="relative pt-4">
                        <label htmlFor="name" className="text-base leading-7 text-blueGray-500">How long have you been in Matrix?*</label>
                        <input type="text" id="mod-durationinmatrix" name="durationinmatrix" placeholder="Your answer" required={true} className="w-full px-4 py-2 mt-2 mr-4 text-base text-black transition duration-500 ease-in-out transform rounded-lg bg-gray-100 focus:border-blueGray-500 focus:bg-white focus:outline-none focus:shadow-outline focus:ring-2 ring-offset-current ring-offset-2" />
                    </div>
                    <div className="relative pt-4">
                        <label htmlFor="name" className="text-base leading-7 text-blueGray-500">How experienced are you as a moderator? If you&apos;ve never been a moderator, then skip this question.*</label>
                        <input type="text" id="moderationexperience" name="moderationexperience" placeholder="Your answer" className="w-full px-4 py-2 mt-2 mr-4 text-base text-black transition duration-500 ease-in-out transform rounded-lg bg-gray-100 focus:border-blueGray-500 focus:bg-white focus:outline-none focus:shadow-outline focus:ring-2 ring-offset-current ring-offset-2" />
                    </div>
                    <div className="relative pt-4">
                        <label htmlFor="name" className="text-base leading-7 text-blueGray-500">On a scale of 1-10, how active are you on Discord?*</label>
                        <input type="range" id="mod-active" min="0" max="10" name="active" placeholder="name" required={true} className="w-full px-0 py-2 mt-2 mr-4 text-base text-black transition duration-500 ease-in-out transform rounded-lg bg-gray-100 focus:border-blueGray-500 focus:bg-white focus:outline-none focus:shadow-outline focus:ring-2 ring-offset-current ring-offset-2" />
                    </div>
                    <div className="relative pt-4">
                        <label htmlFor="name" className="text-base leading-7 text-blueGray-500">On a scale of 1-10, how good is your grammar?</label>
                        <input type="range" id="mod-grammar" min="0" max="10" name="grammar" placeholder="name" required={true} className="w-full px-0 py-2 mt-2 mr-4 text-base text-black transition duration-500 ease-in-out transform rounded-lg bg-gray-100 focus:border-blueGray-500 focus:bg-white focus:outline-none focus:shadow-outline focus:ring-2 ring-offset-current ring-offset-2" />
                    </div>
                    <div className="relative pt-4">
                        <label htmlFor="name" className="text-base leading-7 text-blueGray-500">Submission Date*</label>
                        <input type="date" id="date" name="date" placeholder="name" required={true} className="w-full px-4 py-2 mt-2 mr-4 text-base text-black transition duration-500 ease-in-out transform rounded-lg bg-gray-100 focus:border-blueGray-500 focus:bg-white focus:outline-none focus:shadow-outline focus:ring-2 ring-offset-current ring-offset-2" />
                    </div>
                    <div className="flex flex-wrap mt-4 mb-6 -mx-3">
                        <div className="w-full px-3">
                            <label className="text-base leading-7 text-blueGray-500" htmlFor="description">Any questions?</label>
                            <textarea name="questions" className="w-full h-32 px-4 py-2 mt-2 text-base text-blueGray-500 transition duration-500 ease-in-out transform bg-white border rounded-lg focus:border-blue-500 focus:outline-none focus:shadow-outline focus:ring-2 ring-offset-current ring-offset-2 apearance-none autoexpand" id="mod-questions" type="text" placeholder="Message" />
                        </div>
                    </div>
                    <div className="relative pt-4">
                        <label htmlFor="name" className="text-base leading-7 text-blueGray-500">If your application is accepted, then you will receive an email/message (on Discord) from us. It can take up to two weeks for us to process your application. Messaging our staff members won&apos;t make it go any faster. You will also be given an interview (through Discord) at a time of your choosing. When you submit your application, all of our available positions might be filled. Would you like us to hold your application until one of our positions become available?*</label>
                        <input type="text" id="mod-applicationhold" name="applicationhold" placeholder="Your answer" required={true} className="w-full px-4 py-2 mt-2 mr-4 text-base text-black transition duration-500 ease-in-out transform rounded-lg bg-gray-100 focus:border-blueGray-500 focus:bg-white focus:outline-none focus:shadow-outline focus:ring-2 ring-offset-current ring-offset-2" />
                    </div>
                    <div className="flex pt-8">
                        <label className="flex items-center">
                            <input type="checkbox" required={true} className="form-checkbox" />
                            <span name="agreed" className="ml-2 text-blueGray-500">Do you agree to our terms and conditions and agree to give your best commitment to our group?*</span>
                        </label>
                    </div>
                    <div className="flex items-center w-80 pt-4 mb-4">
                        <input type="submit" value="Submit Application" className="w-full py-3 text-base text-white transition duration-500 ease-in-out transform bg-blue-600 border-blue-600 rounded-md focus:shadow-outline focus:outline-none focus:ring-2 ring-offset-current ring-offset-2 hover:bg-blue-800" />
                    </div>
                </form>
            </div>
        );
    }
};
