import { Component } from "react";

export default class PartnershipApplication extends Component {  
    constructor() {
        super();
        
        this.handleSubmit = this.handleSubmit.bind();
    };

    handleSubmit = (e) => {
        e.preventDefault(); 
        window.alert("We are currently not accepting submissions.");
    };

    render() {
        return (
            <div className="container items-center px-8">
                <form className="flex flex-col transition duration-500 ease-in-out transform ">
                    <div className="relative">
                        <label htmlFor="name" className="text-base leading-7 text-blueGray-500">Email</label>
                        <input type="email" id="email" name="email" placeholder="Your email" required={true} className="w-full px-4 py-2 mt-2 mr-4 text-base text-black transition duration-500 ease-in-out transform rounded-lg bg-gray-100 focus:border-blueGray-500 focus:bg-white focus:outline-none focus:shadow-outline focus:ring-2 ring-offset-current ring-offset-2" />
                    </div>
                    <div className="relative pt-4">
                        <label htmlFor="name" className="text-base leading-7 text-blueGray-500">Discord Username/Tag (DiscordUser#0000)</label>
                        <input type="text" id="username" name="username" placeholder="Your Discord username/tag" required={true} className="w-full px-4 py-2 mt-2 mr-4 text-base text-black transition duration-500 ease-in-out transform rounded-lg bg-gray-100 focus:border-blueGray-500 focus:bg-white focus:outline-none focus:shadow-outline focus:ring-2 ring-offset-current ring-offset-2" />
                    </div>
                    <div className="relative pt-4">
                        <label htmlFor="name" className="text-base leading-7 text-blueGray-500">What position do you hold within your group?</label>
                        <input type="text" id="groupposition" name="groupposition" placeholder="Your answer" required={true} className="w-full px-4 py-2 mt-2 mr-4 text-base text-black transition duration-500 ease-in-out transform rounded-lg bg-gray-100 focus:border-blueGray-500 focus:bg-white focus:outline-none focus:shadow-outline focus:ring-2 ring-offset-current ring-offset-2" />
                    </div>
                    <div className="relative pt-4">
                        <label htmlFor="name" className="text-base leading-7 text-blueGray-500">Why do you want to behold a partnership with Matrix?</label>
                        <input type="text" id="partnershipreason" name="partnershipreason" placeholder="Your answer" required={true} className="w-full px-4 py-2 mt-2 mr-4 text-base text-black transition duration-500 ease-in-out transform rounded-lg bg-gray-100 focus:border-blueGray-500 focus:bg-white focus:outline-none focus:shadow-outline focus:ring-2 ring-offset-current ring-offset-2" />
                    </div>
                    <div className="relative pt-4">
                        <label htmlFor="name" className="text-base leading-7 text-blueGray-500">Do you have any interests with Matrix?</label>
                        <input type="text" id="matrxinterests" name="matrxinterests" placeholder="Your answer" required={true} className="w-full px-4 py-2 mt-2 mr-4 text-base text-black transition duration-500 ease-in-out transform rounded-lg bg-gray-100 focus:border-blueGray-500 focus:bg-white focus:outline-none focus:shadow-outline focus:ring-2 ring-offset-current ring-offset-2" />
                    </div>
                    <div className="relative pt-4">
                        <label htmlFor="name" className="text-base leading-7 text-blueGray-500">What are the benefits for Matrix to have you as a partner?</label>
                        <input type="text" id="partnershipbenefits" name="partnershipbenefits" required={true} placeholder="Your answer" className="w-full px-4 py-2 mt-2 mr-4 text-base text-black transition duration-500 ease-in-out transform rounded-lg bg-gray-100 focus:border-blueGray-500 focus:bg-white focus:outline-none focus:shadow-outline focus:ring-2 ring-offset-current ring-offset-2" />
                    </div>
                    <div className="relative pt-4">
                        <label htmlFor="name" className="text-base leading-7 text-blueGray-500">Does your group have any requirements for a partnership with another group? If your group doesn't have any requirements, then skip this question.</label>
                        <input type="text" id="partneredgrouprequirements" name="partneredgrouprequirements" required={true} placeholder="Your answer" className="w-full px-4 py-2 mt-2 mr-4 text-base text-black transition duration-500 ease-in-out transform rounded-lg bg-gray-100 focus:border-blueGray-500 focus:bg-white focus:outline-none focus:shadow-outline focus:ring-2 ring-offset-current ring-offset-2" />
                    </div>
                    <div className="relative pt-4">
                        <label htmlFor="name" className="text-base leading-7 text-blueGray-500">Are you interested in a career within Matrix?</label>
                        <input type="text" id="matrixcareerinterests" name="matrixcareerinterests" required={true} placeholder="Your answer" className="w-full px-4 py-2 mt-2 mr-4 text-base text-black transition duration-500 ease-in-out transform rounded-lg bg-gray-100 focus:border-blueGray-500 focus:bg-white focus:outline-none focus:shadow-outline focus:ring-2 ring-offset-current ring-offset-2" />
                    </div>
                    <div className="relative pt-4">
                        <label htmlFor="name" className="text-base leading-7 text-blueGray-500">Submission Date</label>  
                        <input type="date" id="date" name="date" placeholder="name" required={true} className="w-full px-4 py-2 mt-2 mr-4 text-base text-black transition duration-500 ease-in-out transform rounded-lg bg-gray-100 focus:border-blueGray-500 focus:bg-white focus:outline-none focus:shadow-outline focus:ring-2 ring-offset-current ring-offset-2" />
                    </div>
                    <div className="flex flex-wrap mt-4 mb-6 -mx-3">
                        <div className="w-full px-3">
                            <label className="text-base leading-7 text-blueGray-500" htmlFor="description">Any questions?</label>
                            <textarea name="questions" className="w-full h-32 px-4 py-2 mt-2 text-base text-blueGray-500 transition duration-500 ease-in-out transform bg-white border rounded-lg focus:border-blue-500 focus:outline-none focus:shadow-outline focus:ring-2 ring-offset-current ring-offset-2 apearance-none autoexpand" id="description" type="text" name="description" placeholder="Message..." defaultValue={""} />
                        </div>
                    </div>
                    <div className="relative pt-4">
                        <label htmlFor="name" className="text-base leading-7 text-blueGray-500">If your application is accepted, then you will receive an email/message (on Discord) from us. It can take up to two weeks for us to process your application. Messaging our staff members won't make it go any faster. You will also be given an interview (through Discord) at a time of your choosing. When you submit your application, all of our available positions might be filled. Would you like us to hold your application until one of our positions become available?</label>
                        <input type="text" id="applicationhold" name="applicationhold" placeholder="Your answer" required={true} className="w-full px-4 py-2 mt-2 mr-4 text-base text-black transition duration-500 ease-in-out transform rounded-lg bg-gray-100 focus:border-blueGray-500 focus:bg-white focus:outline-none focus:shadow-outline focus:ring-2 ring-offset-current ring-offset-2" />
                    </div>
                    <div className="flex pt-8">
                        <label className="flex items-center">
                            <input type="checkbox" required={true} className="form-checkbox" />
                            <span name="agreed" className="ml-2 text-blueGray-500">Do you agree to our terms and conditions and agree to give your best commitment to our group?</span>
                        </label>
                    </div>
                    <div className="flex items-center w-80 pt-4 mb-4">
                        <input type="button" value="Submit Application" className="w-full py-3 text-base text-white transition duration-500 ease-in-out transform bg-blue-600 border-blue-600 rounded-md focus:shadow-outline focus:outline-none focus:ring-2 ring-offset-current ring-offset-2 hover:bg-blue-800" onSubmit={(e) => this.handleSubmit(e)} onClick={(e) => this.handleSubmit(e)}/>
                    </div>
                </form>
            </div>
        );
    }
};