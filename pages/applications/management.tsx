import { Form } from "../../components/layout/forms/Form";
import type { NextPage } from "next";
import { PageContainer } from "../../components/layout/PageContainer";
import { Question } from "../../components/layout/forms/Question";

import { useSession } from "next-auth/react";
import metadata from "../../lib/data/meta.json";

const Management: NextPage = () => {
    const { data: session } = useSession();

    return session && session.user.id ? (
        <PageContainer metadata={metadata["management"]} nav footer>
            <Form type="manager" description={metadata["management"].description}>
                <Question question="How long have you been in the server?*" required />
                <Question question="Why do you want to become a manager for Matrix?*" required />
                <Question question="Do you have any experience with a position like this?*" required />
                <Question question="How capable are you when it comes to managing other staff members?*" required />
                <Question question="How would you handle a situation of a staff member breaking a rule or several rules?*" required />
                <Question question="How would you handle a situation of a regular member breaking a rule or several rules?*" required />
                <Question question="How capable are you when it comes to completing tasks that may consist of small basic tasks that need to be done in the server, creating forms or policies, and other similar tasks?*" required />
                <Question question="How reliable are you?*" required />
                <Question question="Do you consider yourself to be a well-connected individual on Discord?*" required />
            </Form>
        </PageContainer>
    ) : <PageContainer metadata={metadata["management"]} nav footer>
        <p className="h-screen flex flex-row justify-center items-center text-xl text-center font-black tracking-tighter">You need to be logged in to access this page.</p>
    </PageContainer>;
};

export default Management;
