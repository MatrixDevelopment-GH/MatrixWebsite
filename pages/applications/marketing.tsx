import { Form } from "../../components/layout/forms/Form";
import type { NextPage } from "next";
import { PageContainer } from "../../components/layout/PageContainer";
import { Question } from "../../components/layout/forms/Question";

import metadata from "../../lib/data/meta.json";

const Marketing: NextPage = () => {
    return (
        <PageContainer metadata={metadata["marketing"]} nav footer>
            <Form type="marketing agent" description={metadata["marketing"].description}>
                <Question question="How reliable are you?*" required />
                <Question question="How long have you been in the server?*" required />
                <Question question="Do you have any experience as a marketing agent?*" required />
                <Question question="Why do you want to become a marketing agent for Matrix?*" required />
                <Question question="What methods would you use to get members to join our group/use our products?*" required />
                <Question question="What would you do to spread our name across the platform?" required />

            </Form>
        </PageContainer>
    );
};

export default Marketing;