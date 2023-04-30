import type {
    APIGuildScheduledEvent as GuildScheduledEvent,
} from "discord-api-types/v10";
import { NextPage } from "next";

import { AnimatedContainer } from "../../layout/containers/AnimatedContainer";
import { PageSection } from "../../layout/sections/PageSection";
import { EventCard } from "../../layout/cards/EventCard";
import { FeatureContainer } from "../../layout/containers/FeatureContainer";

interface EventProps {
    events: GuildScheduledEvent[] | null;
}

const Events: NextPage<EventProps> = ({events}: EventProps): JSX.Element => (
    <PageSection className="flex flex-col" id="events" padding>
        <div className="flex flex-col gap-y-20">
            <div className="flex flex-col justify-start gap-y-5 w-full px-0 lg:px-20 pt-20">
                <h2 className="lg:px-0 text-4xl md:text-6xl font-black leading-10 tracking-tighter leading-extratight text-gray-900 dark:text-mtxWhite 2xl:text-7xl">
                    Events
                </h2>
                <p className="dark:text-mtxWhite 2xl:text-xl">
                    View the latest events going on at Matrix
                    Development.
                </p>
            </div>

            <AnimatedContainer animated="up">
                <FeatureContainer>
                    {!events || events.length === 0 ? (
                        <p className="dark:text-mtxWhite">
                            No events are currently scheduled.
                        </p>
                    ) : (
                        events &&
                        events.map &&
                        events.map((event: GuildScheduledEvent) => (
                            <EventCard event={event} key={event.id} />
                        ))
                    )}
                </FeatureContainer>
            </AnimatedContainer>
        </div>
    </PageSection>
)

export default Events;
