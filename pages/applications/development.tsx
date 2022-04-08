import { Dropdown } from "../../components/layout/forms/Dropdown";
import { Form } from "../../components/layout/forms/Form";
import type { NextPage } from "next";
import { PageContainer } from "../../components/layout/PageContainer";
import { Question } from "../../components/layout/forms/Question";

import metadata from "../../lib/data/meta.json";

const Development: NextPage = () => {
    return (
        <PageContainer metadata={metadata["development"]} nav footer>
            <Form type="developer" description={metadata["development"].description}>
                <Question question="How reliable are you?*" required />
                <Question question="How long have you been in the server?*" required />
                <Question question="Why do you want to become a developer for Matrix?*" required />
                <Question question="How many months/years of experience do you have as a developer?*" required />
                <Question question="What languages, tools, and/or frameworks do you know and/or work with? Which one do you prefer using?" required />

                <Dropdown question="Preferred development type (Next.js used for main website)*" options={[
                    "Discord Bot Development",
                    "ront-end Website Development",
                    "Back-end Website Development",
                    "Full-stack Website Development",
                    "Game Development",
                    "Other"
                ]} required />

                <Question question="How capable are you when it comes to maintaining a project?*" required />
                <Question question="Do you have any previous work that you can show us?*" required />
                <Question question="Do you have github? If you don't then find out what it is and get a Github account.*" required />
            </Form>
        </PageContainer>
    );
};

export default Development;