import API from "../API/API";
import Listener from "../structures/Listener";
import MatrixClient from "../client/Client";

import { version } from "discord.js";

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

            console.log(`${client.util.getTime()} | [ discord.js ] discord.js Version: ${version}`);
            client.user.setPresence({
                activities: [
                    {
                        name: `${client.guilds.cache.size} servers | ${client.config.defaultPrefix}help`,
                        type: "WATCHING"
                    }
                ],
                status: "online"
            });

            new API(client).start();

            return console.log(`${client.util.getTime()} | [ MatrixClient ] ${client.user.tag} is ready and online | Status: ${statuses[client.user.presence.status]} | Websocket Ping: ${client.ws.ping.toFixed(2)}ms`); 
        } catch (error) {
            return console.log(`${client.util.getTime()} | [ Matrix Client ]: ${error.stack}`);
        };
    };
};