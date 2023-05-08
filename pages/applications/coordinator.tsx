import { Dropdown } from "../../components/layout/forms/Dropdown";
import { Form } from "../../components/layout/forms/Form";
import type { NextPage } from "next";
import { PageContainer } from "../../components/layout/containers/PageContainer";
import { Question } from "../../components/layout/forms/Question";
import { Slider } from "../../components/layout/forms/Slider";

import { useSession } from "next-auth/react";
import metadata from "../../lib/data/meta.json";

const Coordinator: NextPage = (): JSX.Element => {
    const { data: session } = useSession();

    const questionsSlider = [
        {
            id: "discord-activity",
            question: "On a scale of 1-10, how active are you on Discord?*",
            required: true
        },
        {
            id: "grammar",
            question: "On a scale of 1 - 10, how good is your grammar?*",
            required: true
        },
        {
            id: "teamwork-env",
            question:
                "On a scale of 1 - 10, how good are you at working in a team environment?*",
            required: true
        }
    ];

    const questionsStr = [
        {
            id: "reliable",
            question: "How reliable are you? Please be specific?*",
            required: true
        },
        {
            id: "server",
            question: "How long have you been in the server?",
            required: false
        },
        {
            id: "why-apply",
            question:
                "Why do you want to apply for this position at Matrix Development?*",
            required: true
        },
        {
            id: "experience",
            question: "Do you have any experience in such a position?*",
            required: true
        },
        {
            id: "summarize",
            question: "Summarise Matrix Development in a few words.*",
            required: true
        },
        {
            id: "methods",
            question:
                "What kind of events are you interested in hosting?*",
            required: true
        },
        {
            id: "process",
            question: "Describe the process you would do to host events. *",
            required: true
        },
        {
            id: "interact",
            question:
                "How would you interact with the community?*",
            required: true
        }
    ];

    return session && session.user.id ? (
        <PageContainer metadata={metadata["development"]} nav footer>
            <Form
                type="developer"
                description={metadata["event-coordination"].description}>
                    {questionsSlider.map((question) => (
                        <Slider
                            key={question.id}
                            question={question.question}
                            required={question.required}
                            id={question.id}
                        />
                    ))}

                    {questionsStr.map((question) => (
                        <Question
                            key={question.id}
                            question={question.question}
                            required={question.required}
                            id={question.id}
                        />
                    ))}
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

export default Coordinator;
