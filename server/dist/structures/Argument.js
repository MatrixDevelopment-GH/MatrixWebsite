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
const Error_1 = __importDefault(require("./Error"));
class Argument {
    constructor(options) {
        this.client = options.client;
        this.command = options.command;
        this.dispose = options.dispose;
        this.errorMessage = options.errorMessage;
        this.filter = options.filter;
        this.idle = options.idle;
        this.message = options.message;
        this.max = options.max;
        this.maxProcessed = options.maxProcessed;
        this.time = options.time;
    }
    ;
    exec(collected) {
        return __awaiter(this, void 0, void 0, function* () {
            throw new Error_1.default("NOT_IMPLEMENTED", this.client, this.constructor.name, this.exec.name);
        });
    }
    ;
    start() {
        return __awaiter(this, void 0, void 0, function* () {
            const currentPrefix = yield this.client.commandHandler.prefix.fetch(this.message);
            return this.message.reply({
                embeds: [
                    {
                        color: this.client.util.defaultEmbedColour,
                        author: {
                            name: this.errorMessage,
                            iconURL: this.message.author.displayAvatarURL({ dynamic: true })
                        },
                        description: `**Command Description:** ${this.command.description}\n**Command Usage:** \`${currentPrefix}${this.command.usage}\`\n**Usage Examples:** ${this.command.examples.map(example => `\`${currentPrefix + example}\``).join(", ")}\n**Command Cancellation:** \`cancel\``,
                        footer: {
                            text: `Warning: Ending command prompt for the ${this.command.id} command in ${this.time / 1000} seconds.`
                        }
                    }
                ]
            })
                .then((message) => __awaiter(this, void 0, void 0, function* () {
                const collector = message.channel.createMessageCollector({ filter: this.filter, time: this.time, idle: this.idle, dispose: this.dispose, max: this.max, maxProcessed: this.maxProcessed });
                collector.on("collect", (m) => __awaiter(this, void 0, void 0, function* () {
                    if (m.content.toLowerCase() === "cancel") {
                        message.reply({
                            embeds: [
                                {
                                    color: this.client.util.defaultEmbedColour,
                                    description: `**Successfully cancelled the command prompt for the \`${this.command.id}\` command.**`
                                }
                            ]
                        });
                        return collector.stop();
                    }
                    else {
                        yield this.exec(m)
                            .then(() => {
                            return collector.stop();
                        });
                    }
                    ;
                }));
                collector.on("end", (_collected, reason) => __awaiter(this, void 0, void 0, function* () {
                    if (reason === "time") {
                        message.reply({
                            embeds: [
                                {
                                    color: this.client.util.defaultEmbedColour,
                                    description: `:stopwatch: **You took too long to respond. This command has now been cancelled.**`
                                }
                            ]
                        });
                    }
                    ;
                    return collector.stop();
                }));
            }))
                .catch(error => {
                console.error(`${this.client.util.getTime()} | [ MatrixClient ] ${error.stack}`);
                return this.message.reply({
                    embeds: [
                        {
                            color: this.client.util.defaultEmbedColour,
                            description: "**Whoops!** Looks like an unexpected error occurred. Please try again later."
                        }
                    ]
                });
            });
        });
    }
    ;
}
exports.default = Argument;
;
