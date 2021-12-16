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
const child_process_1 = require("child_process");
const Command_1 = __importDefault(require("../../structures/Command"));
const Config_1 = require("../../client/Config");
class UpdateCommand extends Command_1.default {
    constructor() {
        super("update", {
            categoryID: "Private",
            channel: "all",
            cooldown: 5,
            description: "Updates the bot from GitHub.",
            disabled: false,
            examples: ["update"],
            exceptions: {
                ignoreCooldown: Config_1.configOptions.owners,
                ignorePermissions: Config_1.configOptions.owners
            },
            permissions: {
                clientPermissions: [],
                userPermissions: []
            },
            ownerOnly: true,
            usage: "update"
        });
    }
    ;
    exec(client, message, _args, _Discord) {
        return __awaiter(this, void 0, void 0, function* () {
            return (0, child_process_1.exec)("cd .. && cd .. && cd .. && cd .. && git pull", (error, stdout, _stderr) => {
                if (error) {
                    console.log(`${client.util.getTime()} | [ MatrixClient ] ${error.stack}`);
                    return message.channel.send({
                        embeds: [
                            {
                                color: client.util.defaultEmbedColour,
                                description: "Failed to update code from GitHub as an unexpected error occurred."
                            }
                        ]
                    });
                }
                ;
                return message.channel.send(`\`\`\`${stdout}\`\`\``);
            });
        });
    }
    ;
}
exports.default = UpdateCommand;
;
