import { Listener, version as akairo_version } from "discord-akairo";
import { version } from "discord.js";
<<<<<<< HEAD
import API from "../../API/API";
=======
>>>>>>> 651c87f501122c95d81b9d309ecda4cd774836d5
import MatrixClient from "../../client/Client";

export default class ReadyListener extends Listener {
    public constructor() {
        super("ready", {
            category: "client",
            emitter: "client",
            event: "ready"
        });
    };

    public async exec(): Promise<void> {
        const client: MatrixClient = this.client as MatrixClient;

        try {
            const statuses = {
                "online": "Online",
                "idle": "Idle",
                "dnd": "Do Not Disturb",
                "invisible": "Offline"
            };

            console.log(`${client.util.time()} | [ discord-akairo ] discord-akairo Version: ${akairo_version}\n${client.util.time()} | [ discord.js ] discord.vs Version: ${version}`);
            client.user.setPresence({
                activities: [
                    {
                        name: `${client.guilds.cache.size} servers | ${client.config.defaultPrefix}help`,
                        type: "WATCHING"
                    }
                ],
                status: "online"
            });

<<<<<<< HEAD
            new API(client).start();

=======
>>>>>>> 651c87f501122c95d81b9d309ecda4cd774836d5
            return console.log(`${client.util.time()} | [ MatrixClient ] ${client.user.tag} is ready and online | Status: ${statuses[client.user.presence.status]} | Websocket Ping: ${client.ws.ping.toFixed(2)}ms`); 
        } catch (error) {
            return console.log(`${client.util.time()} | [ Matrix Client ]: ${error.stack}`);
        };
    };
};