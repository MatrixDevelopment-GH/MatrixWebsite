"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const builders_1 = require("@discordjs/builders");
const Listener_1 = __importDefault(require("../structures/Listener"));
class VoiceStateUpdateListener extends Listener_1.default {
    constructor() {
        super("voiceStateUpdate", {
            categoryID: "client",
            emitter: "client",
            name: "voiceStateUpdate"
        });
    }
    ;
    exec(client, oldState, newState) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const logging = oldState.guild.channels.cache.get("762678495733219398") || newState.guild.channels.cache.get("762678495733219398");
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
                                description: `${newState.member} **joined** the ${newState.channel} voice channel at ${(0, builders_1.time)(new Date(), "T")}.`
                            }
                        ]
                    });
                }
                else if (!newState.member.voice.channel) {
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
                                description: `${newState.member} **left** the ${oldState.channel} voice channel at ${(0, builders_1.time)(new Date(), "T")}.`
                            }
                        ]
                    });
                }
            }
            catch (error) {
                return console.log(`${client.util.getTime()} | [ MatrixClient ] ${error.stack}`);
            }
        });
    }
    ;
}
exports.default = VoiceStateUpdateListener;
;
