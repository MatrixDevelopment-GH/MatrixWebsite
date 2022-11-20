import { Form } from "../../components/layout/forms/Form";
import type { NextPage } from "next";
import { PageContainer } from "../../components/layout/PageContainer";
import { Question } from "../../components/layout/forms/Question";

import { useSession } from "next-auth/react";
import metadata from "../../lib/data/meta.json";

const Moderation: NextPage = () => {
    const { data: session } = useSession();

    return session && session.user.id ? (
        <PageContainer metadata={metadata["moderation"]} nav footer>
            <Form type="moderator" description={metadata["moderation"].description}>
                <Question question="How reliable are you?*" required />
                <Question question="How long have you been in the server?*" required />
                <Question question="Do you have any experience as a moderator?*" required />
                <Question question="Why do you want to become a moderator for Matrix?*" required />
                <Question question="How would you handle a situation of a user breaking a level-one rule? Include as much info as possible." required />
                <Question question="How would you handle a situation of a user breaking multiple level-two or level-three rules at once? Include as much info as possible." required />
            </Form>
        </PageContainer>
    ) : <PageContainer metadata={metadata["moderation"]} nav footer>
        <p className="h-screen flex flex-row justify-center items-center text-xl text-center font-black tracking-tighter">You need to be logged in to access this page.</p>
    </PageContainer>;
};

export default Moderation;
