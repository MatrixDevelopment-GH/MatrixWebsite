import { time } from "@discordjs/builders";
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
            const logging: TextChannel = oldState.guild.channels.cache.get("762678495733219398") as TextChannel || newState.guild.channels.cache.get("762678495733219398") as TextChannel;
            if (newState.member.voice.channel) {
                return logging.send({
                    embeds: [
                        {
                            color: "GREEN",
                            author: {
                                name: `${newState.member.user.tag} (${newState.member.id})`,
                                iconURL: newState.member.displayAvatarURL({ dynamic: true })
                            },
                            title: "Member joined voice channel",
                            thumbnail: {
                                url: newState.member.displayAvatarURL({ dynamic: true })
                            },
                            description: `${newState.member} **joined** the ${newState.channel} voice channel at ${time(new Date(), "T")}.`
                        }
                    ]
                })
            } else if (!newState.member.voice.channel) {
                return logging.send({
                    embeds: [
                        {
                            color: "RED",
                            author: {
                                name: `${newState.member.user.tag} (${newState.member.id})`,
                                iconURL: newState.member.displayAvatarURL({ dynamic: true })
                            },
                            title: "Member left voice channel",
                            thumbnail: {
                                url: newState.member.displayAvatarURL({ dynamic: true })
                            },
                            description: `${newState.member} **left** the ${oldState.channel} voice channel at ${time(new Date(), "T")}.`
                        }
                    ]
                })
            }
        } catch (error) {
            return console.log(`${client.util.getTime()} | [ MatrixClient ] ${error.stack}`);
        }
    };
};