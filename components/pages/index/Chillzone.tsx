import { PageSection } from "../../layout/sections/PageSection";
import { IllustrationContainer } from "../../layout/containers/IllustrationContainer";
import { TextContainer } from "../../layout/containers/TextContainer";
import { TextContent } from "../../layout/components/TextContent";
import { TextHeader } from "../../layout/components/TextHeader";
import { AnimatedLink } from "../../layout/components/AnimatedLink";

import illustrations from "../../illustrations/exports";

export const Chillzone = () => (
    <PageSection id="hangout" padding>
        <IllustrationContainer position="left" animated="up">
            <illustrations.Hangout className="hidden md:block h-full w-full" />
        </IllustrationContainer>
        <TextContainer position="right" animated="up">
            <TextHeader>
                Your <span className="text-indigo-500">ultimate</span> Discord
                chillzone.
            </TextHeader>
            <TextContent>
                We believe that inclusion of all people is a must. That&apos;s
                why Matrix Development has decided to become not just an
                organisation specific to developers, but to any ordinary Discord
                user. We&apos;ve created a welcoming, interactive and engaging
                community environment with giveaways, events, self roles and
                much more. So what are you waiting for? Come on in!
                <br />
                <br />
                <AnimatedLink
                    href="/discord"
                    id="link-bar-three"
                    text="Join the community"
                />
            </TextContent>
        </TextContainer>
    </PageSection>
);
