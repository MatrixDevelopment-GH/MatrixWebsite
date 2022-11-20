import { Form } from "../../components/layout/forms/Form";
import type { NextPage } from "next";
import { PageContainer } from "../../components/layout/PageContainer";
import { Question } from "../../components/layout/forms/Question";

import { useSession } from "next-auth/react";
import metadata from "../../lib/data/meta.json";

const Support: NextPage = () => {
    const { data: session } = useSession();
    
    return session && session.user.id ? (
        <PageContainer metadata={metadata["support"]} nav footer>
            <Form type="support agent" description={metadata["support"].description}>
                <Question question="How reliable are you?*" required />
                <Question question="How long have you been in the server?*" required />
                <Question question="Why do you want to become a support agent for Matrix Development?*" required />
                <Question question="Do you have any experience with a position like this?*" required />
                <Question question="Do you generally work well with others?*" required />
                <Question question="If you don't know how to assist someone with what they need help with, what would you do?*" required />
                <Question question="What would you do if you were in a situation where a user became rude/toxic while you were helping them?*" required />
            </Form>
        </PageContainer>
    ) : <PageContainer metadata={metadata["development"]} nav footer>
        <p className="h-screen flex flex-row justify-center items-center text-xl text-center font-black tracking-tighter">You need to be logged in to access this page.</p>
</PageContainer>
};

export default Support;