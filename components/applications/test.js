import { Component } from "react";
import { Webhook } from "../../functions/webhook";

export default class TestApplication extends Component {
    constructor() {
        super();

        this.handleSubmit = this.handleSubmit.bind();
    }

    handleSubmit = (event) => {
        event.preventDefault();

        console.log(document.getElementById("test"));
    }
    render() {
        return (
            <form>
                <div className="relative">
                    <label htmlFor="name" className="text-base leading-7 text-blueGray-500">Test*</label>
                    <input type="email" id="test" name="test" placeholder="Your test" required={true} className="w-full px-4 py-2 mt-2 mr-4 text-base text-black transition duration-500 ease-in-out transform rounded-lg bg-gray-100 focus:border-blueGray-500 focus:bg-white focus:outline-none focus:shadow-outline focus:ring-2 ring-offset-current ring-offset-2" />
                </div>

                <div className="flex items-center w-80 pt-4 mb-4">
                    <input type="submit" value="Submit Application" className="w-full py-3 text-base text-white transition duration-500 ease-in-out transform bg-blue-600 border-blue-600 rounded-md focus:shadow-outline focus:outline-none focus:ring-2 ring-offset-current ring-offset-2 hover:bg-blue-800" />
                </div>
            </form>
        );
    }
}