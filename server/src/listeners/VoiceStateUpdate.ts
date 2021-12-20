import { TextChannel, VoiceState } from "discord.js";

import MatrixClient from "../client/Client";
import Listener from "../structures/Listener";

export default class VoiceStateUpdateListener extends Listener {
    public constructor() {
        super("voiceStateUpdate", {
            categoryID: "client",
            emitter: "client",
            name: "voiceStateUpdate"
        });
    };

    public async exec(client: MatrixClient, oldState: VoiceState, newState: VoiceState) {
        try {
            const logging: TextChannel = newState.guild.channels.cache.get("762678495733219398") as TextChannel;
            if (newState.member) {
                return logging.send({
                    embeds: [
                        {
                            
                        }
                    ]
                })
            } else if (!newState.member) {
                return logging.send({
                    embeds: [
                        {

                        }
                    ]
                })
            }
        } catch (error) {
            return console.log(`${client.util.getTime()} | [ MatrixClient ] ${error.stack}`);
        }
    };
};