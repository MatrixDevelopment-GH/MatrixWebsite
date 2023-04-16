import { Dropdown } from "../../components/layout/forms/Dropdown";
import { Form } from "../../components/layout/forms/Form";
import type { NextPage } from "next";
import { PageContainer } from "../../components/layout/containers/PageContainer";
import { Question } from "../../components/layout/forms/Question";
import { Slider } from "../../components/layout/forms/Slider";

import { useSession } from "next-auth/react";
import metadata from "../../lib/data/meta.json";

const Development: NextPage = (): JSX.Element => {
    const { data: session } = useSession();

    return session && session.user.id ? (
        <PageContainer metadata={metadata["development"]} nav footer>
            <Form
                type="developer"
                description={metadata["development"].description}>
                <Slider
                    question="On a scale of 1-10, how active are you on Discord?"
                    required
                    id="discord-activity"
                />

                <Slider
                    question="On a scale of 1 - 10, how good is your grammar?"
                    required
                    id="grammar"
                />

                <Slider
                    question="On a scale of 1 - 10, how good are you at working in a team environment?"
                    required
                    id="teamwork-env"
                />

                <Question
                    question="How reliable are you? Please be specific?"
                    required
                    id="reliable"
                />

                <Question
                    question="Why do you want to apply for this position at Matrix Development?"
                    required
                    id="why-apply"
                />

                <Question
                    question="Do you have any experience in such a position?"
                    required
                    id="experience"
                />

                <Question
                    question="What languages, tools or frameworks do you know and/or work with? Which one do you prefer using?"
                    required
                    id="experience"
                />

                <Dropdown
                    question="What is your preferred development type?*"
                    options={[
                        "Discord Bot Development",
                        "Website Development",
                        "Game Development",
                        "Other"
                    ]}
                    required
                    id="preferences"
                />

                <Question
                    question="How capable are you when it comes to maintaining a project?*"
                    required
                    id="maintenance"
                />
                <Question
                    question="Do you have any previous work that you can show us?*"
                    required
                    id="previous-work"
                />
                <Question
                    question="What is your Email/Github Page?"
                    required
                    id="contact"
                />
            </Form>
        </PageContainer>
    ) : (
        <PageContainer metadata={metadata["development"]} nav footer>
            <p className="h-screen flex flex-row justify-center items-center text-xl text-center font-black tracking-tighter">
                You need to be logged in to access this page.
            </p>
        </PageContainer>
    );
};

export default Development;
