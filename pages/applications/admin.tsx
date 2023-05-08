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
            id: "past",
            question:
                "Have you worked as a staff member at Matrix before?* (if you haven't, you will most likely be rejected.)",
            required: true
        },
        {
            id: "managing",
            question: "How capable are you when it comes to managing other staff members?*",
            required: true
        },
        {
            id: "summarize",
            question: "Summarise Matrix Development in a few words.*",
            required: true
        },
        {
            id: "rule-breaking_staff",
            question:
                "How would you handle a situation of a staff member breaking a rule or several rules?*",
            required: true
        },
        {
            id: "rule-breaking_regular",
            question: "How would you handle a situation of a regular member breaking a rule or several rules?* ",
            required: true
        },
        {
            id: "capability",
            question:
                "How capable are you when it comes to completing tasks that may consist of small basic tasks that need to be done in the server, creating forms or policies, and other similar tasks?* ",
            required: true
        },
        {
            id: "connection",
            question: "Do you consider yourself to be a well-connected individual on Discord?* ",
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
