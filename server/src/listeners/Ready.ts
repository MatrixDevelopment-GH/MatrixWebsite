import API from "../API/API";
import Listener from "../structures/Listener";
import MatrixClient from "../client/Client";

import { ClientPresenceStatusData, version } from "discord.js";

export default class ReadyListener extends Listener {
    public constructor() {
        super("ready", {
            categoryID: "client",
            emitter: "client",
            name: "ready"
        });
    };

    public async exec(client: MatrixClient): Promise<void> {
        try {
            const statuses = {
                "online": "Online",
                "idle": "Idle",
                "dnd": "Do Not Disturb",
                "invisible": "Offline"
            };

            const platforms = {
                "web": "Browser",
                "mobile": "Mobile",
                "desktop": "Desktop App"
            };

            console.log(`${client.util.getTime()} | [ discord.js ] discord.js Version: ${version}`);
            client.user.setPresence({
                activities: [
                    {
                        name: `${await (await client.guilds.fetch("755687537753718815")).memberCount} users | ${client.config.defaultPrefix}help`,
                        type: "WATCHING"
                    }
                ],
                status: "online"
            });

            new API(client).start();

            /*client.webhooks.botStatus.send({
                embeds: [
                    {
                        color: client.util.defaultEmbedColour,
                        author: {
                            name: `Matrix Development: ${client.user.username} | Bot Status Update`,
                            icon_url: client.user.displayAvatarURL({ dynamic: true })
                        },
                        thumbnail: {
                            url: client.user.displayAvatarURL({ dynamic: true })
                        },
                        fields: [
                            { name: "Client Status", value: `${client.util.emojis.online.toString()} ${(statuses[client.user.presence.status as string]).toString()}`, inline: true },
                            { name: "Time", value: client.util.getTime().toString(), inline: true },
                            { name: "Platform", value: platforms[client.user.presence.clientStatus as keyof ClientPresenceStatusData].toString() }
                        ]
                    }
                ]
            });*/

            return console.log(`${client.util.getTime()} | [ MatrixClient ] ${client.user.tag} is ready and online | Status: ${statuses[client.user.presence.status]} | Websocket Ping: ${client.ws.ping.toFixed(2)}ms`); 
        } catch (error) {
            return console.log(`${client.util.getTime()} | [ Matrix Client ]: ${error.stack}`);
        };
    };
};