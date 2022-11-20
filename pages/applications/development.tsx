import { Dropdown } from "../../components/layout/forms/Dropdown";
import { Form } from "../../components/layout/forms/Form";
import type { NextPage } from "next";
import { PageContainer } from "../../components/layout/PageContainer";
import { Question } from "../../components/layout/forms/Question";

import { useSession } from "next-auth/react";
import metadata from "../../lib/data/meta.json";

const Development: NextPage = () => {
    const { data: session } = useSession();

    return session && session.user.id ? (
        <PageContainer metadata={metadata["development"]} nav footer>
            <Form type="developer" description={metadata["development"].description}>
                <Question question="How reliable are you?*" required id="reliability" />
                <Question question="How long have you been in the server?*" required id="member-duration" />
                <Question question="Why do you want to become a developer for Matrix?*" required id="motives" />
                <Question question="How many months/years of experience do you have as a developer?*" required id="experience" />
                <Question question="What languages, tools, and/or frameworks do you know and/or work with? Which one do you prefer using?" required id="skillset" />

                <Dropdown question="Preferred development type (Next.js used for main website)*" options={[
                    "Discord Bot Development",
                    "Front-end Website Development",
                    "Back-end Website Development",
                    "Full-stack Website Development",
                    "Game Development",
                    "Other"
                ]} required id="preferences" />

                <Question question="How capable are you when it comes to maintaining a project?*" required id="maintenance" />
                <Question question="Do you have any previous work that you can show us?*" required id="previous-work" />
                <Question question="Do you have GitHub? If you don't then find out what it is and get a GitHub account.*" required id="github" />
            </Form>
        </PageContainer>
    ) : <PageContainer metadata={metadata["development"]} nav footer>
        <p className="h-screen flex flex-row justify-center items-center text-xl text-center font-black tracking-tighter">You need to be logged in to access this page.</p>
    </PageContainer>;
};

export default Development;