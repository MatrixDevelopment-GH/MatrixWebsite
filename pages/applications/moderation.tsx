import { Form } from "../../components/layout/forms/Form";
import { Slider } from "../../components/layout/forms/Slider";
import type { NextPage } from "next";
import { PageContainer } from "../../components/layout/containers/PageContainer";
import { Question } from "../../components/layout/forms/Question";

import { useSession } from "next-auth/react";
import metadata from "../../lib/data/meta.json";

const Moderation: NextPage = (): JSX.Element => {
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
            question: "How reliable are you? Please be specific.*",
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
            question:
                "Do you have any experience in such a position? If not, enter N/A.*",
            required: true
        },
        {
            id: "lv-1",
            question:
                "How would you handle a situation of a user breaking a level-one rule? Include as much info as possible.*",
            required: true
        },
        {
            id: "lv-2",
            question:
                "How would you handle a situation of a user breaking multiple level-two or level-three rules at once? Include as much info as possible.*",
            required: true
        },
        {
            id: "sussyStaff",
            question:
                "If you catch a staff member violating our guidelines, what actions would you take?*",
            required: true
        },
        {
            id: "raid",
            question: "What actions would you take during a server raid?*",
            required: true
        },
        {
            id: "nitro",
            question:
                "What would you do if you see a user asking for free Nitro?*",
            required: true
        },
        {
            id: "advertise",
            question:
                "How would you response if a user advertised either via DMs or in the server?*",
            required: true
        }
    ];

    return session && session.user.id ? (
        <PageContainer metadata={metadata["moderation"]} nav footer>
            <Form
                type="moderator"
                description={metadata["moderation"].description}>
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
        <PageContainer metadata={metadata["moderation"]} nav footer>
            <p className="h-screen flex flex-row justify-center items-center text-xl text-center font-black tracking-tighter">
                You need to be logged in to access this page.
            </p>
        </PageContainer>
    );
};

export default Moderation;
