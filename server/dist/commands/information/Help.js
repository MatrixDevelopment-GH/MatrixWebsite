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
class HelpCommand extends Command_1.default {
    constructor() {
        super("help", {
            categoryID: "Information",
            channel: "all",
            cooldown: 10,
            description: "The command/module help center for Matrix Bot.",
            disabled: false,
            examples: ["help", "help ping", "help information"],
            exceptions: {
                ignoreCooldown: Config_1.configOptions.owners,
                ignorePermissions: Config_1.configOptions.owners
            },
            permissions: {
                clientPermissions: ["SEND_MESSAGES", "MANAGE_MESSAGES", "USE_EXTERNAL_EMOJIS", "EMBED_LINKS"],
                userPermissions: []
            },
            ownerOnly: false,
            usage: "help [command | module]"
        });
    }
    ;
    exec(client, message, args, Discord) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const prefix = yield client.commandHandler.prefix.fetch(message);
                if (!args[1]) {
                    return message.channel.send({
                        embeds: [
                            client.util.embed({
                                color: client.util.defaultEmbedColour,
                                author: {
                                    name: `${client.user.username} - Command & Module Help/General Information Centre`,
                                    icon_url: client.user.displayAvatarURL({ dynamic: true })
                                },
                                description: `Welcome to the module/command help centre documentation for [**<:Matrix:849434752389087243> ${client.user.username}™**](https://www.google.com/), where you can view the full directory of modules and commands.\n\nThe current configured prefix for the server is \`${prefix}\` or <@${client.user.id}>. You can change the prefix using [\`${prefix}${client.commandHandler.commands.get("setprefix").usage}\`](https://www.google.com/) or view the full command list [**here**](https://www.google.com/).\n\n[**Command Structure/Arguments |** \`${prefix}help [commands | arguments]\`](https://www.google.com/)\n\`\`\`md\n> <prefix><command> [optional argument] <required argument>\n> <>: Required Command Argument(s)\n> []: Optional Command Argument(s)\n> | : Argument Seperator (for several arguments)\`\`\`\n[**Command Modules (Categories) |** \`${prefix}help [module]\`](https://www.google.com/)\n\`\`\`md\n> ${client.commandHandler.categories.map(category => category.id).join(", ")}\`\`\``,
                                footer: {
                                    text: `©️2020-2021 Matrix Bot™ by ${client.users.cache.get(client.config.owners[0]).tag} and Matrix Development. All rights reserved.`,
                                    iconURL: client.user.displayAvatarURL({ dynamic: true })
                                }
                            })
                        ]
                    });
                }
                else if (args[1]) {
                    if (client.commandHandler.categories.get(client.util.capitalize(args[1]))) {
                        const category = client.commandHandler.categories.get(client.util.capitalize(args[1]));
                        return message.channel.send({
                            embeds: [
                                new Discord.MessageEmbed()
                                    .setColor(client.util.defaultEmbedColour)
                                    .setAuthor(`${client.user.username} - ${category.id} Module (${category.commands ? category.commands.size : "0"} commands)`, client.user.displayAvatarURL({ dynamic: true }))
                                    .setDescription(`**Type** [\`${yield client.commandHandler.prefix.fetch(message)}${this.id} <command>\`](https://www.google.com/) **to learn more about a specific command.\n Type** [\`${prefix}${this.id} command\`](https://www.google.com/) **to learn more about commands.**`)
                                    .addFields({ name: "**Module (Category) Description**", value: client.util.moduleDescriptions[category.id] }, { name: `${category.id} Module Commands (${category.commands ? category.commands.size : 0})`, value: category.commands ? category.commands.map(cmd => `[\`${cmd.id}\`](https://www.google.com/)`).join(", ") : "No commands were found for this command module. View the full command list [**here**](https://www.google.com/)." })
                                    .setThumbnail(client.user.displayAvatarURL({ dynamic: true }))
                            ]
                        });
                    }
                    else if (!client.commandHandler.categories.get(client.util.capitalize(args[1]))) {
                        let command = client.commandHandler.commands.get(args[1].toLowerCase());
                        if (!command)
                            command = client.commandHandler.aliases.get(args[1].toLowerCase());
                        const cmd = command;
                        if (!cmd && (args[1].toLowerCase() === "command" || args[1].toLowerCase() === "commands")) {
                            return message.channel.send({
                                embeds: [
                                    new Discord.MessageEmbed()
                                        .setColor(client.util.defaultEmbedColour)
                                        .setAuthor(`${client.user.username} - Command & Module Help Information Centre | Commands`, client.user.displayAvatarURL({ dynamic: true }))
                                        .addFields({ name: "**1.1) What are commands?**", value: "One of the most unique features of the multi-level communication platform Discord is its bots. Discord bots are AIs that can perform a number of useful automated tasks and bot commands on your server, such as welcoming new members, moderating content, and banning rule breakers. You can use bot commands to add music, memes, games, and other content to your server. Whether you’re an admin looking for help moderating your server or a user looking for new ways to interact with fellow server members, Discord bots can bring your experience to the next level." }, { name: "**1.2) How do commands work?**", value: `Commands generally have the same format or structure with Discord bots. They start with a prefix (which help bots to identifty messages as commands), then followed by the command name then arguments, which are data in the message which helps the bot to execute certain commands. You can learn more about arguments by using [\`${prefix}${this.id} arguments]\`](https://www.google.com/). If you execute the help command, you will see underneath the **Command Structure/Arguments** section the command structure.` }, { name: "**1.3) How do I learn more about certain commands? (Pt. I)**", value: `In ${client.user.username}'s command system, each command is assigned a module or category, which basically are genres to categorize commands into. If you use the [\`${prefix}${this.id} <module>]\`](https://www.google.com/), you can view the list of commands for each module. if you use the [\`${prefix}${this.id} <command>]\`](https://www.google.com/) command, you can find more about a certain command.` }, { name: "**1.4) How do I learn more about certain commands? (Pt. II)**", value: `If you have tried out the [\`${prefix}${this.id} <command>]\`](https://www.google.com/) command, you may notice there are several pieces of information such as the command name, module, cooldown duration, etc. Sometimes for example the full description of the command is not shown to make the message look nicer, but you may want to read the full description. You can do so by using the [\`${prefix}${this.id} <command> <section>\`](https://www.google.com/) command. The \`section\` argument represents the type of information you would want to look closer at, such as the description.` }, { name: "**1.5) List of command help sections**", value: "`name`, `module`, `cooldown`, `description`, `aliases`, `usage`, `examples`, `user-permissions`, `bot-permissions`" }, { name: "**1.6) Command help examples**", value: `Command Information: \`${prefix}${this.id} ping\`\nSection Details: \`${prefix}${this.id} ping description\`` })
                                ]
                            });
                        }
                        else if (!cmd && (args[1].toLowerCase() === "module" || args[1].toLowerCase() === "modules")) {
                            return message.channel.send({
                                embeds: [
                                    new Discord.MessageEmbed()
                                        .setColor(client.util.defaultEmbedColour)
                                        .setAuthor(`${client.user.username} - Command & Module Help Information Centre | Modules`, client.user.displayAvatarURL({ dynamic: true }))
                                        .addFields({ name: "**3.1) What are modules?**", value: "Modules, also known as categories, are groups of commands. They are used for categorizing commands into certain \"genres\", which makes them easier to identify. For example, the \`help\` command would be categorized under the \`information\` moduke, since the \`help\` command \"gives information\"." }, { name: "**3.2) How do modules work?**", value: `The full list of modules are found in the **Command Modules (Categories)** section. You can find the list of commands categorized under them by using [\`${prefix}help [module]\`](https://www.google.com/). From there you can find more about commands.` }, { name: "**3.3) List of command modules**", value: client.commandHandler.categories.map(category => `\`${category.id}\``).join(", ") }, { name: "**3.4) Module help examples**", value: `\`${prefix}${this.id} information\`, \`${prefix}${this.id} configuration\`` })
                                ]
                            });
                        }
                        ;
                        if (!cmd)
                            return message.channel.send({
                                embeds: [
                                    new Discord.MessageEmbed()
                                        .setColor(client.util.defaultEmbedColour)
                                        .setAuthor(`The help command/module was not found in the directory.`, message.author.displayAvatarURL({ dynamic: true }))
                                        .setDescription(`${message.author}, the command/module you are looking for was not found in the directory. To view the list of modules, use the [\`${prefix}${this.id}\`](https://www.google.com/) command without any arguments. To view the list of commands for each module, use [\`${prefix}${this.id} <module>\`](https://www.google.com/).\n\n**Command Usage:** [\`${prefix}${this.id} <module | command>\`](https://www.google.com/)\n**Command Usage Example:** [\`${prefix}${this.id} information\`](https://www.google.com/)`)
                                ]
                            });
                        if (cmd) {
                            const firstLine = `**Command Name:** \`${cmd.id}\` **| Module:** \`${cmd.categoryID}\` **| Command Cooldown:** \`${command.cooldown} seconds\``.length <= 88 ? `**Command Name:** \`${cmd.id}\` **| Module:** \`${cmd.categoryID}\` **| Command Cooldown:** \`${command.cooldown} seconds\`` : `**Command Name:** \`${cmd.id}\` **| Module:** \`${cmd.categoryID}\` **| Cooldown:** \`${command.cooldown} seconds\``;
                            const secondLine = `**Command Description:** \`${cmd.description.length <= "Change Matrix Bot's prefix for the current server".length - "...".length ? cmd.description : `${cmd.description.slice(0, "Change Matrix Bot's prefix for the current server".length - "...".length)}...`}\``;
                            const thirdLine = !cmd.aliases || cmd.aliases.length < 2 ? `**Command Aliases:** ${cmd.aliases ? cmd.aliases.map(name => `\`${name}\``).join(", ") : "`N/A`"} **| Command Usage:** \`${prefix}${cmd.usage}\`` : `**Command Aliases:** ${cmd.aliases ? `\`${cmd.aliases[0]} +${cmd.aliases.length - 1} more\`` : "`None`"} **| Usage:** \`${prefix}${cmd.usage}\``;
                            const commandExamples = (yield Promise.all(cmd.examples.map((example) => __awaiter(this, void 0, void 0, function* () { return `\`${prefix}${example}\``; })))).join(", ");
                            const userPermissions = cmd.permissions.userPermissions.length > 0 ? (yield Promise.all(cmd.permissions.userPermissions.map((permission) => __awaiter(this, void 0, void 0, function* () { return `\`${client.util.permission(permission)}\``; })))).join(", ") : "N/A";
                            const clientPermissions = cmd.permissions.clientPermissions.length > 0 ? (yield Promise.all(cmd.permissions.clientPermissions.map((permission) => __awaiter(this, void 0, void 0, function* () { return `\`${client.util.permission(permission)}\``; })))).join(", ") : "N/A";
                            return message.channel.send({
                                embeds: [
                                    new Discord.MessageEmbed()
                                        .setColor(client.util.defaultEmbedColour)
                                        .setAuthor(`${client.user.username} Command Help Centre | ${client.util.capitalize(cmd.id)} Command`, client.user.displayAvatarURL({ dynamic: true }))
                                        .setDescription(`${firstLine}\n${secondLine}\n${thirdLine}\n**Command Usage Examples:** ${typeof cmd.examples === "object" ? commandExamples : `\`${cmd.examples}\``}\n**Required User Permissions:** ${userPermissions}\n**Required Bot Permissions:** ${clientPermissions}`)
                                    //.setFooter(`[] = Optional Arguments | <> = Compulsory Arguments`)
                                ]
                            });
                        }
                        ;
                    }
                    ;
                }
                ;
            }
            catch (error) {
                return console.log(`${client.util.getTime()} | [ MatrixClient ] ${error.stack}`);
            }
            ;
        });
    }
    ;
}
exports.default = HelpCommand;
;
