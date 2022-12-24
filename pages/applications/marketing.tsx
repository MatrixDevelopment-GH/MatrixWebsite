import { Form } from "../../components/layout/forms/Form";
import type { NextPage } from "next";
import { PageContainer } from "../../components/layout/containers/PageContainer";
import { Question } from "../../components/layout/forms/Question";

import { useSession } from "next-auth/react";
import metadata from "../../lib/data/meta.json";

const Marketing: NextPage = (): JSX.Element => {
    const { data: session } = useSession();

    return session && session.user.id ? (
        <PageContainer metadata={metadata["marketing"]} nav footer>
            <Form
                type="marketing"
                description={metadata["marketing"].description}>
                <Question
                    question="Summarise Matrix Development in a few words.*"
                    required
                />
                <Question
                    question="What methods would you use to get members to join our group/use our products?*"
                    required
                />
                <Question
                    question="What would you do to spread our name?*"
                    required
                />
                <Question
                    question="Do you have any connections that could assist with marketing?*"
                    required
                />
            </Form>
        </PageContainer>
    ) : (
        <PageContainer metadata={metadata["marketing"]} nav footer>
            <p className="h-screen flex flex-row justify-center items-center text-xl text-center font-black tracking-tighter">
                You need to be logged in to access this page.
            </p>
        </PageContainer>
    );
};

export default Marketing;
