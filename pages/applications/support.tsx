import { Form } from "../../components/layout/forms/Form";
import type { NextPage } from "next";
import { PageContainer } from "../../components/layout/containers/PageContainer";
import { Question } from "../../components/layout/forms/Question";

import { useSession } from "next-auth/react";
import metadata from "../../lib/data/meta.json";

const Support: NextPage = (): JSX.Element => {
    const { data: session } = useSession();

    return session && session.user.id ? (
        <PageContainer metadata={metadata["support"]} nav footer>
            <Form type="support" description={metadata["support"].description}>
                <Question
                    question="Do you generally work well with others?*"
                    required
                />
                <Question
                    question="If you don't know how to assist someone with what they need help with, what would you do?*"
                    required
                />
                <Question
                    question="What would you do if you were in a situation where a user became rude/toxic while you were helping them?*"
                    required
                />
                <Question
                    question="What actions would you take if a user was abusing a support channel/ticket?*"
                    required
                />
            </Form>
        </PageContainer>
    ) : (
        <PageContainer metadata={metadata["support"]} nav footer>
            <p className="h-screen flex flex-row justify-center items-center text-xl text-center font-black tracking-tighter">
                You need to be logged in to access this page.
            </p>
        </PageContainer>
    );
};

export default Support;
