import { Component } from "react";
import { Webhook } from "../../functions/webhook";
import { fetchServer } from "../../functions/fetch";

export default class DeveloperApplication extends Component {
    constructor() {
        super();

        this.handleSubmit = this.handleSubmit.bind();
    };

    handleSubmit = (event) => {
        event.preventDefault();

        const lines = [
            `Developer Application submitted at ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()}.\n\n`,
            `**Email:** ${document.getElementById("dev-email").value}\n`,
            `**Discord:** ${document.getElementById("dev-username").value}\n`,
            `**How active are you?:** ${document.getElementById("dev-active").value}\n`,
            `**Do you have any experience with Node.js or Python?:** ${document.getElementById("nodejspython").value}\n`,
            `**Do you have any experience with Lua:?** ${document.getElementById("lua").value}\n`,
            `**Which one would you prefer?:** ${document.getElementById("langpreference").value}\n`,
            `**What kind of development do you prefer to do?:** ${document.getElementById("developmentpreference").value}\n`,
            `**Any questions?:** ${document.getElementById("dev-questions").value || "N/A"}`
        ];

        const message = lines.join("");

        fetchServer()
            .then(res => res.json())
            .then(res => {
                if (!res.members.includes(document.getElementById("dev-userid").value)) return window.alert("You are not in our Discord server.");
                new Webhook().sendDeveloper(message);

                return window.alert("Successfully submitted your application! We'll get back to you as soon as possible via Discord.");
            })
            .catch(() => {
                new Webhook().sendDeveloper(message);

                return window.alert("Successfully submitted your application! We'll get back to you as soon as possible via Discord.");
            });
    };

    render() {
        return (
            <div className="container items-center px-8">
                <form className="flex flex-col transition duration-500 ease-in-out transform" onSubmit={(event) => this.handleSubmit(event)}>
                    <div className="relative">
                        <label htmlFor="email" className="text-base leading-7 text-blueGray-500">Email*</label>
                        <input type="email" id="dev-email" name="email" placeholder="Your email" required={true} className="w-full px-4 py-2 mt-2 mr-4 text-base text-black transition duration-500 ease-in-out transform rounded-lg bg-gray-100 focus:border-blueGray-500 focus:bg-white focus:outline-none focus:shadow-outline focus:ring-2 ring-offset-current ring-offset-2" />
                    </div>
                    <div className="relative pt-4">
                        <label htmlFor="username" className="text-base leading-7 text-blueGray-500">Discord Username/Tag (DiscordUser#0000)*</label>
                        <input type="text" id="dev-username" name="username" placeholder="Your Discord username/tag" required={true} className="w-full px-4 py-2 mt-2 mr-4 text-base text-black transition duration-500 ease-in-out transform rounded-lg bg-gray-100 focus:border-blueGray-500 focus:bg-white focus:outline-none focus:shadow-outline focus:ring-2 ring-offset-current ring-offset-2" />
                    </div>
                    <div className="relative pt-4">
                        <label htmlFor="userid" className="text-base leading-7 text-blueGray-500">Discord User ID*</label>
                        <input type="text" id="dev-userid" name="userid" placeholder="Your Discord user ID" required={true} className="w-full px-4 py-2 mt-2 mr-4 text-base text-black transition duration-500 ease-in-out transform rounded-lg bg-gray-100 focus:border-blueGray-500 focus:bg-white focus:outline-none focus:shadow-outline focus:ring-2 ring-offset-current ring-offset-2" />
                    </div>
                    <div className="relative pt-4">
                        <label htmlFor="active" className="text-base leading-7 text-blueGray-500">On a scale of 1-10, how active are you?*</label>
                        <input type="range" id="dev-active" min="0" max="10" name="active" placeholder="name" required={true} className="w-full px-0 py-2 mt-2 mr-4 text-base text-black transition duration-500 ease-in-out transform rounded-lg bg-gray-100 focus:border-blueGray-500 focus:bg-white focus:outline-none focus:shadow-outline focus:ring-2 ring-offset-current ring-offset-2" />
                    </div>
                    <div className="relative pt-4">
                        <label htmlFor="nodejspython" className="text-base leading-7 text-blueGray-500">Do you have any experience with Node.js or Python?*</label>
                        <input type="text" id="nodejspython" name="nodejspython" placeholder="Your answer" required={true} className="w-full px-4 py-2 mt-2 mr-4 text-base text-black transition duration-500 ease-in-out transform rounded-lg bg-gray-100 focus:border-blueGray-500 focus:bg-white focus:outline-none focus:shadow-outline focus:ring-2 ring-offset-current ring-offset-2" />
                    </div>
                    <div className="relative pt-4">
                        <label htmlFor="lua" className="text-base leading-7 text-blueGray-500">Do you have any experience with Lua?*</label>
                        <input type="text" id="lua" name="lua" placeholder="Your answer" required={true} className="w-full px-4 py-2 mt-2 mr-4 text-base text-black transition duration-500 ease-in-out transform rounded-lg bg-gray-100 focus:border-blueGray-500 focus:bg-white focus:outline-none focus:shadow-outline focus:ring-2 ring-offset-current ring-offset-2" />
                    </div>
                    <div className="relative mt-4">
                        <label htmlFor="langpreference" className="text-base leading-7 text-blueGray-500">Which one would you prefer?*</label>
                        <select name="langpreference" id="langpreference" required={true} className="w-full px-4 py-2 mt-2 text-base text-black transition duration-500 ease-in-out transform rounded-lg bg-gray-100 focus:border-blueGray-500 focus:bg-white focus:outline-none focus:shadow-outline focus:ring-2 ring-offset-current ring-offset-2">
                            <option>None</option>
                            <option>Node.js</option>
                            <option>Python</option>
                            <option>Lua</option>
                            <option>Any</option>
                            <option>Other</option>
                        </select>
                    </div>
                    <div className="relative mt-4">
                        <label htmlFor="developmentpreference" className="text-base leading-7 text-blueGray-500">What kind of development do you prefer to do?*</label>
                        <select required={true} name="developmentpreference" id="developmentpreference" className="w-full px-4 py-2 mt-2 text-base text-black transition duration-500 ease-in-out transform rounded-lg bg-gray-100 focus:border-blueGray-500 focus:bg-white focus:outline-none focus:shadow-outline focus:ring-2 ring-offset-current ring-offset-2">
                            <option>None</option>
                            <option>Discord Bot Development</option>
                            <option>Website Development</option>
                            <option>Game Development</option>
                            <option>Any</option>
                            <option>Other</option>
                        </select>
                    </div>
                    <div className="relative pt-4">
                        <label htmlFor="date" className="text-base leading-7 text-blueGray-500">Submission Date*</label>
                        <input type="date" id="date" name="date" placeholder="name" required={true} className="w-full px-4 py-2 mt-2 mr-4 text-base text-black transition duration-500 ease-in-out transform rounded-lg bg-gray-100 focus:border-blueGray-500 focus:bg-white focus:outline-none focus:shadow-outline focus:ring-2 ring-offset-current ring-offset-2" />
                    </div>
                    <div className="flex flex-wrap mt-4 mb-6 -mx-3">
                        <div className="w-full px-3">
                            <label className="text-base leading-7 text-blueGray-500" htmlFor="description">Any questions?</label>
                            <textarea name="questions" className="w-full h-32 px-4 py-2 mt-2 text-base text-blueGray-500 transition duration-500 ease-in-out transform bg-white border rounded-lg focus:border-blue-500 focus:outline-none focus:shadow-outline focus:ring-2 ring-offset-current ring-offset-2 apearance-none autoexpand" id="dev-questions" type="text" placeholder="Message" />
                        </div>
                    </div>
                    <div className="flex">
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
