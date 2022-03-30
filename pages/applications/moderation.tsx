import { Link } from "../../lib/next/components";
import type { NextPage } from "next";
import { PageContainer } from "../../components/layout/PageContainer";

import metadata from "../../lib/data/meta.json";

const Moderation: NextPage = () => {
    return (
        <PageContainer metadata={metadata["moderation"]} nav footer>
            <div className="flex items-center justify-center min-h-screen py-28 font-segoe">
                <div className="w-full md:w-4/5 mx-42 px-12 pb-8 pt-16 bg-white rounded-3xl md:shadow-2xl">
                    <div className="space-y-6">
                        <form action="">
                            <h2 className="text-2xl font-bold ">Submit your moderator application</h2>
                            <p className="my-4 font-semibold opacity-70 pb-10">
                                {metadata["moderation"].description}
                            </p>
                            <label className="text-base font-bold opacity-70">Email*</label>
                            <input
                                type="email"
                                className="p-3 mt-2 mb-4 w-full bg-slate-200 rounded border-2 border-slate-200 focus:border-slate-600 focus:outline-none"
                                placeholder="E.g. admin@matrixdev.xyz"
                                required
                            />
                            <label className="text-base font-bold opacity-70">Discord Username/Tag*</label>
                            <input
                                type="text"
                                className="p-3 mt-2 mb-4 w-full bg-slate-200 rounded border-2 border-slate-200 focus:border-slate-600 focus:outline-none"
                                placeholder="E.g. Trxppy#5537"
                                required
                                pattern="^.{3,32}#[0-9]{4}$"
                            />
                            <label className="text-base font-bold opacity-70">Discord User ID*</label>
                            <input
                                type="text"
                                className="p-3 mt-2 mb-4 w-full bg-slate-200 rounded border-2 border-slate-200 focus:border-slate-600 focus:outline-none"
                                placeholder="E.g. 599324888716804108"
                                required
                                minLength={18}
                                maxLength={18}
                            />
                            <label className="text-base font-bold opacity-70">
                                If there was a fight, what would you do?*
                            </label>
                            <textarea className="w-full p-3 mt-2 mb-4 w-full bg-slate-200 rounded border-2 border-slate-200 focus:border-slate-600 focus:outline-none font-semibold text-sm opacity-70" required />
                            <label className="text-base font-bold opacity-70">
                                What would you do if you encountered a problem?*
                            </label>
                            <textarea className="w-full p-3 mt-2 mb-4 w-full bg-slate-200 rounded border-2 border-slate-200 focus:border-slate-600 focus:outline-none font-semibold text-sm opacity-70" required />
                            <label className="text-base font-bold opacity-70">
                                How long have you been in Matrix?*
                            </label>
                            <textarea className="w-full p-3 mt-2 mb-4 w-full bg-slate-200 rounded border-2 border-slate-200 focus:border-slate-600 focus:outline-none font-semibold text-sm opacity-70" />
                            <label className="text-base font-bold opacity-70">
                                How experienced are you as a moderator? If you&apos;ve never been a moderator, then skip this question.
                            </label>
                            <textarea className="w-full p-3 mt-2 mb-4 w-full bg-slate-200 rounded border-2 border-slate-200 focus:border-slate-600 focus:outline-none font-semibold text-sm opacity-70" required />
                            <label className="text-base font-bold opacity-70">On a scale of 1-10, how good is your grammar?*</label>
                            <input type="range" min="0" max="10" name="grammar" required={true} className="w-full px-0 py-2 mt-2 mr-4 text-base transition duration-500 ease-in-out transform bg-gray-100 focus:none" />
                            <label className="text-base font-bold opacity-70">On a scale of 1-10, how active are you?*</label>
                            <input type="range" min="0" max="10" name="active" required={true} className="w-full px-0 py-2 mt-2 mr-4 text-base transition duration-500 ease-in-out transform bg-gray-100 focus:none" />
                            <label className="text-base font-bold opacity-70">
                                Any other questions?
                            </label>
                            <textarea className="w-full p-3 mt-2 mb-4 w-full bg-slate-200 rounded border-2 border-slate-200 focus:border-slate-600 focus:outline-none font-semibold text-sm opacity-70" />
                            <div className="my-2 font-medium opacity-70 flex flex-row gap-x-3 items-center justify-start">
                                <input type="checkbox" required />
                                Do you agree to our <Link href="/legal/terms" passHref><a className="underline p-0 m-0 -ml-1.5 -mr-2.5">terms</a></Link>?*
                            </div>
                            <input
                                type="submit"
                                className="py-3 px-6 my-2 bg-emerald-500 text-white font-medium rounded bg-indigo-500 cursor-pointer ease-in-out duration-300 hover:brightness-75   "
                                defaultValue="Send"
                            />
                        </form>
                    </div>
                </div>
            </div>
        </PageContainer>
    );
};

export default Moderation;