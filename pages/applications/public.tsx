import { Form } from "../../components/layout/forms/Form";
import type { NextPage } from "next";
import { PageContainer } from "../../components/layout/containers/PageContainer";
import { Question } from "../../components/layout/forms/Question";

import { useSession } from "next-auth/react";
import metadata from "../../lib/data/meta.json";

const Public: NextPage = (): JSX.Element => {
    const { data: session } = useSession();

    return session && session.user.id ? (
        <PageContainer metadata={metadata["public"]} nav footer>
            <Form type="public" description={metadata["public"].description}>
                <Question
                    question="Describe your personality in a few words.*"
                    required
                />
                <Question
                    question="What methods would you use to get the server active?*"
                    required
                />
                <Question
                    question="What would you do to get a user to talk in the server?*"
                    required
                />
                <Question
                    question="If you were tasked to host an event, what kind of event would you host?*"
                    required
                />
                <Question
                    question="How good are you at initiating/maintaining conversations?*"
                    required
                />
            </Form>
        </PageContainer>
    ) : (
        <PageContainer metadata={metadata["public"]} nav footer>
            <p className="h-screen flex flex-row justify-center items-center text-xl text-center font-black tracking-tighter">
                You need to be logged in to access this page.
            </p>
        </PageContainer>
    );
};

export default Public;
