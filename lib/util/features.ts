import type { APIGuild as Guild } from "discord-api-types/v10";
import type { Feature } from "../../types/main";
import {
    faRocket,
    faSmile,
    faStarHalfStroke,
    faUserFriends,
    faWrench
} from "@fortawesome/free-solid-svg-icons";

/**
 * Fetches the features of the Discord server.
 * @param {Guild} data The guild data from the API.
 * @returns
 */
export const getFeatures = (data: Guild | null): Feature[] => {
    return [
        {
            icon: faUserFriends,
            title: `${
                data && data["approximate_member_count"]
                    ? data["approximate_member_count"]
                    : 2000
            } Members`,
            description:
                "A welcoming, interactive and engaging community environment with giveaways, events, self roles and much more.",
            color: "orange"
        },
        {
            icon: faSmile,
            title: `${
                data && data["emojis"] ? data["emojis"].length : 141
            } Emojis`,
            description:
                "Stand out among the crowd with the wide variety of awesome, shiny emojis for you to use to express yourself!",
            color: "green"
        },
        {
            icon: faStarHalfStroke,
            title: `${data && data.roles ? data.roles.length : 87} Roles`,
            description:
                "Assign yourself some shiny new roles to let us know who you are, or simply assign yourself notification roles to be notified when important updates are announced.",
            color: "blue"
        },
        {
            title: "Extensive Products",
            description:
                "We've created several Discord bots for our members to use for free ranging from music to server management.",
            color: "purple"
        },
        {
            icon: faWrench,
            title: "Various Services",
            description:
                "We offer services regarding front/backend, API's (web development) and Discord bot development.",
            color: "indigo"
        },
        {
            icon: faRocket,
            title: `Level ${
                data && data["premium_tier"] ? data["premium_tier"] : "2"
            } Boosted`,
            description: `Enjoy the Nitro perks of a level ${
                data ? data["premium_tier"] : "2"
            } boosted Discord server, including a wider range of emojis, better audio quality and enhanced streaming quality.`,
            color: "pink"
        }
    ];
};
