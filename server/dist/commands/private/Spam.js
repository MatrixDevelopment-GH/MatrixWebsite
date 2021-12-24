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
const Command_1 = __importDefault(require("../../structures/Command"));
const Config_1 = require("../../client/Config");
class SpamCommand extends Command_1.default {
    constructor() {
        super("spam", {
            categoryID: "Private",
            channel: "all",
            cooldown: 5,
            description: "Spams a provided message",
            disabled: false,
            examples: ["spam Test"],
            exceptions: {
                ignoreCooldown: Config_1.configOptions.owners,
                ignorePermissions: Config_1.configOptions.owners
            },
            permissions: {
                clientPermissions: [],
                userPermissions: []
            },
            ownerOnly: true,
            usage: "spam <message>"
        });
    }
    ;
    exec(client, message, args, _Discord) {
        return __awaiter(this, void 0, void 0, function* () {
            const _arguments = [];
            const commandArguments = args;
            delete commandArguments[0];
            commandArguments.forEach((argument) => {
                _arguments.push(argument);
            });
            const msg = `${_arguments.join(" ")}\n`;
            if (_arguments.length === 0)
                return message.reply({
                    embeds: [
                        {
                            color: client.util.defaultEmbedColour,
                            description: `Please provide a message to spam!`
                        }
                    ]
                });
            setInterval(() => {
                message.channel.send(msg.repeat(66));
            }, 4000);
        });
    }
    ;
}
exports.default = SpamCommand;
;
