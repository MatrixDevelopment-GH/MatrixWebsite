import { Component } from "react";
import { Webhook } from "../../functions/webhook";

export default class DeveloperApplication extends Component {
    constructor() {
        super();
        
        this.handleSubmit = this.handleSubmit.bind();
    };

    handleSubmit = (event) => {
        event.preventDefault(); 
        /*fetch("https://matrixwebsite.cssudii.tk/api/v1/get/server/755687537753718815", {
            credentials: "include"
        })
        .then(res => res.json())
        .then(res => {
            if (!res.members.includes(event.target.userid.value)) return window.alert("You are not in our Discord server.");
        })
        .catch(() => {
            return window.alert("We are currently not accepting any applications.");
        });*/

        const message = `Developer Application submitted at ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()}.\n\n**Email:** ${event.target.email.value}\n**Discord Username/Tag (DiscordUser#0000):** ${event.target.username.value}\n**On a scale of 1-10, how active are you?:** ${event.target.active.value}\n**Do you have any experience with Node.js or Python?:** ${event.target.nodejspython.value}\n**Do you have any experience with Lua:?** ${event.target.lua.value}\n**Which one would you prefer?:** ${event.target.langpreference.value}\n**What kind of development do you prefer to do?:** ${event.target.developmentpreference.value}\n**Any questions?:** ${event.target.questions.value}`;
        new Webhook().sendDeveloper(message);

        return window.alert("Success!");
    };

    render() {
        return (
            <div className="container items-center px-8">
                <form className="flex flex-col transition duration-500 ease-in-out transform ">
                    <div className="relative">
                        <label htmlFor="email" className="text-base leading-7 text-blueGray-500">Email</label>
                        <input type="email" id="email" name="email" placeholder="Your email" required={true} className="w-full px-4 py-2 mt-2 mr-4 text-base text-black transition duration-500 ease-in-out transform rounded-lg bg-gray-100 focus:border-blueGray-500 focus:bg-white focus:outline-none focus:shadow-outline focus:ring-2 ring-offset-current ring-offset-2" />
                    </div>
                    <div className="relative pt-4">
                        <label htmlFor="username" className="text-base leading-7 text-blueGray-500">Discord Username/Tag (DiscordUser#0000)</label>
                        <input type="text" id="username" name="username" placeholder="Your Discord username/tag" required={true} className="w-full px-4 py-2 mt-2 mr-4 text-base text-black transition duration-500 ease-in-out transform rounded-lg bg-gray-100 focus:border-blueGray-500 focus:bg-white focus:outline-none focus:shadow-outline focus:ring-2 ring-offset-current ring-offset-2" />
                    </div>
                    <div className="relative pt-4">
                        <label htmlFor="userid" className="text-base leading-7 text-blueGray-500">Discord User ID</label>
                        <input type="text" id="userid" name="userid" placeholder="Your Discord user ID" required={true} className="w-full px-4 py-2 mt-2 mr-4 text-base text-black transition duration-500 ease-in-out transform rounded-lg bg-gray-100 focus:border-blueGray-500 focus:bg-white focus:outline-none focus:shadow-outline focus:ring-2 ring-offset-current ring-offset-2" />
                    </div>
                    <div className="relative pt-4">
                        <label htmlFor="active" className="text-base leading-7 text-blueGray-500">On a scale of 1-10, how active are you?</label>
                        <input type="range" id="active" min="0" max="10" name="active" placeholder="name" required={true} className="w-full px-0 py-2 mt-2 mr-4 text-base text-black transition duration-500 ease-in-out transform rounded-lg bg-gray-100 focus:border-blueGray-500 focus:bg-white focus:outline-none focus:shadow-outline focus:ring-2 ring-offset-current ring-offset-2" />
                    </div>
                    <div className="relative pt-4">
                        <label htmlFor="nodejspython" className="text-base leading-7 text-blueGray-500">Do you have any experience with Node.js or Python?</label>
                        <input type="text" id="nodejspython" name="nodejspython" placeholder="Your answer" required={true} className="w-full px-4 py-2 mt-2 mr-4 text-base text-black transition duration-500 ease-in-out transform rounded-lg bg-gray-100 focus:border-blueGray-500 focus:bg-white focus:outline-none focus:shadow-outline focus:ring-2 ring-offset-current ring-offset-2" />
                    </div>
                    <div className="relative pt-4">
                        <label htmlFor="lua" className="text-base leading-7 text-blueGray-500">Do you have any experience with Lua?</label>
                        <input type="text" id="lua" name="lua" placeholder="Your answer" required={true} className="w-full px-4 py-2 mt-2 mr-4 text-base text-black transition duration-500 ease-in-out transform rounded-lg bg-gray-100 focus:border-blueGray-500 focus:bg-white focus:outline-none focus:shadow-outline focus:ring-2 ring-offset-current ring-offset-2" />
                    </div>
                    <div className="relative mt-4">
                        <label htmlFor="langpreference" className="text-base leading-7 text-blueGray-500">Which one would you prefer?</label>
                        <select name="langpreference" required={true} className="w-full px-4 py-2 mt-2 text-base text-black transition duration-500 ease-in-out transform rounded-lg bg-gray-100 focus:border-blueGray-500 focus:bg-white focus:outline-none focus:shadow-outline focus:ring-2 ring-offset-current ring-offset-2">
                            <option>None</option>
                            <option>Node.js</option>
                            <option>Python</option>
                            <option>Lua</option>
                            <option>Any</option>
                            <option>Other</option>
                        </select>
                    </div>
                    <div className="relative mt-4">
                        <label htmlFor="developmentpreference" className="text-base leading-7 text-blueGray-500">What kind of development do you prefer to do? </label>
                        <select required={true} name="developmentpreference" className="w-full px-4 py-2 mt-2 text-base text-black transition duration-500 ease-in-out transform rounded-lg bg-gray-100 focus:border-blueGray-500 focus:bg-white focus:outline-none focus:shadow-outline focus:ring-2 ring-offset-current ring-offset-2">
                            <option>None</option>
                            <option>Discord Bot Development</option>
                            <option>Website Development</option>
                            <option>Game Development</option>
                            <option>Any</option>
                            <option>Other</option>
                        </select>
                    </div>
                    <div className="relative pt-4">
                        <label htmlFor="date" className="text-base leading-7 text-blueGray-500">Submission Date</label>  
                        <input type="date" id="date" name="date" placeholder="name" required={true} className="w-full px-4 py-2 mt-2 mr-4 text-base text-black transition duration-500 ease-in-out transform rounded-lg bg-gray-100 focus:border-blueGray-500 focus:bg-white focus:outline-none focus:shadow-outline focus:ring-2 ring-offset-current ring-offset-2" />
                    </div>
                    <div className="flex flex-wrap mt-4 mb-6 -mx-3">
                        <div className="w-full px-3">
                            <label className="text-base leading-7 text-blueGray-500" htmlFor="questions">Any questions?</label>
                            <textarea name="questions" className="w-full h-32 px-4 py-2 mt-2 text-base text-blueGray-500 transition duration-500 ease-in-out transform bg-white border rounded-lg focus:border-blue-500 focus:outline-none focus:shadow-outline focus:ring-2 ring-offset-current ring-offset-2 apearance-none autoexpand" id="description" type="text" name="description" placeholder="Message..." defaultValue={""} />
                        </div>
                    </div>
                    <div className="flex">
                        <label className="flex items-center">
                            <input type="checkbox" required={true} className="form-checkbox" />
                            <span name="agreed" className="ml-2 text-blueGray-500">Do you agree to our terms and conditions and agree to give your best commitment to our group?</span>
                        </label>
                    </div>
                    <div className="flex items-center w-80 pt-4 mb-4">
                        <input type="submit" value="Submit Application" className="w-full py-3 text-base text-white transition duration-500 ease-in-out transform bg-blue-600 border-blue-600 rounded-md focus:shadow-outline focus:outline-none focus:ring-2 ring-offset-current ring-offset-2 hover:bg-blue-800" onClick={(event) => this.handleSubmit(event)} />
                    </div>
                </form>
            </div>
        );
    }
};