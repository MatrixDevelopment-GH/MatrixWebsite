import { Form } from "../../components/layout/forms/Form";
import type { NextPage } from "next";
import { PageContainer } from "../../components/layout/PageContainer";
import { Question } from "../../components/layout/forms/Question";

import metadata from "../../lib/data/meta.json";

const Support: NextPage = () => {
    return (
        <PageContainer metadata={metadata["support"]} nav footer>
            <Form type="support agent" description={metadata["support"].description}>
                <Question question="How reliable are you?*" required />
                <Question question="How long have you been in the server?*" required />
                <Question question="DWhy do you want to become a support agent for Matrix Development?*" required />
                <Question question="Do you have any experience with a position like this?*" required />
                <Question question="Do you generally work well with others?*" required />
                <Question question="If you don't know how to assist someone with what they need help with, what would you do?*" required />
                <Question question="What would you do if you were in a situation where a user became rude/toxic while you were helping them?*" required />
            </Form>
        </PageContainer>
    );
};

export default Support;