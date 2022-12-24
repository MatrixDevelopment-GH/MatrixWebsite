import { Form } from "../../components/layout/forms/Form";
import type { NextPage } from "next";
import { PageContainer } from "../../components/layout/containers/PageContainer";
import { Question } from "../../components/layout/forms/Question";

import { useSession } from "next-auth/react";
import metadata from "../../lib/data/meta.json";

const Moderation: NextPage = (): JSX.Element => {
    const { data: session } = useSession();

    return session && session.user.id ? (
        <PageContainer metadata={metadata["moderation"]} nav footer>
            <Form
                type="moderator"
                description={metadata["moderation"].description}>
                <Question
                    question="How would you handle a situation of a user breaking a level-one rule? Include as much info as possible.*"
                    required
                />
                <Question
                    question="How would you handle a situation of a user breaking multiple level-two or level-three rules at once? Include as much info as possible.*"
                    required
                />
                <Question
                    question="If you catch a staff member violating our guidelines, what actions would you take?*"
                    required
                />
                <Question
                    question="What actions would you take during a server raid?*"
                    required
                />
                <Question
                    question="What would you do if you see a user asking for free Nitro?*"
                    required
                />
                <Question
                    question="How would you response if a user advertised either via DMs or in the server?*"
                    required
                />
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
