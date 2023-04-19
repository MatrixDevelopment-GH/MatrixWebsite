import { IllustrationContainer } from "../../layout/containers/IllustrationContainer";
import { TextContainer } from "../../layout/containers/TextContainer";
import { TextContent } from "../../layout/components/TextContent";
import { TextHeader } from "../../layout/components/TextHeader";
import { PageSection } from "../../layout/sections/PageSection";
import { AnimatedLink } from "../../layout/components/AnimatedLink";

import illustrations from "../../illustrations/exports";

export const Connect = () => (
    <PageSection id="updates" padding>
        <IllustrationContainer position="left" animated="up">
            <illustrations.Announcements className="w-full h-full hidden md:block lg:scale-110" />
        </IllustrationContainer>
        <TextContainer position="right" animated="up">
            <TextHeader>
                Keeping you <span className="text-indigo-500">connected.</span>
            </TextHeader>
            <TextContent>
                Server members can often feel overwhelmed by servers with
                several announcement/update-purposed channels scattered all over
                the place. That&apos;s why we&apos;ve decided to create a
                dedicated channel category and in-website blog to neatly
                organize the important updates in once place.
                <br />
                <br />
                <AnimatedLink
                    href="/about#events"
                    id="link-bar-five"
                    text="View the latest updates"
                />
            </TextContent>
        </TextContainer>
    </PageSection>
);
