import { Command } from "discord-akairo";
import { Message } from "discord.js";

import MatrixClient from "../client/Client";

export default class ErrorEmbed {
    public invalidArguments(client: MatrixClient, command: Command, message: Message, errorMessage: string) {
        client.util.embed({
            color: client.util.defaultEmbedColour,
            author: {
                name: "**This command was cancelled as the provided arguments were invalid.**",
                icon_url: message.author.displayAvatarURL({ dynamic: true })
            },
            description: `Hey there **${message.author.username}**, the \`${command.id}\` command was cancelled as the arguments you provided for the command were invalid. ${errorMessage} In the future, please provide arguments necessary with commands and ensure they are valid.\n\n**Command Usage:** \`${command.description.usage}\`\n**Command Usage Example:** \`${Array.isArray(command.description.examples) ? command.description.examples[0] : command.description.examples}\``
        });
    };

    public missingAruments(client: MatrixClient, command: Command, message: Message, errorMessage: string) {
        client.util.embed({
            color: client.util.defaultEmbedColour,
            author: {
                name: "**This command was cancelled as no required arguments were provided.**",
                icon_url: message.author.displayAvatarURL({ dynamic: true })
            },
            description: `Hey there **${message.author.username}**, the \`${command.id}\` command was cancelled as no arguments that are required for the command were provided. ${errorMessage} In the future, please provide arguments necessary with commands and ensure they are valid.\n\n**Command Usage:** \`${command.description.usage}\`\n**Command Usage Example:** \`${Array.isArray(command.description.examples) ? command.description.examples[0] : command.description.examples}\``
        });
    };

    public userPermissionsMissing(client: MatrixClient, errorMessage: string, message: Message) {
        client.util.embed({
            color: client.util.defaultEmbedColour,
            author: {
                name: "**Looks like you're missing permissions! You must construct additional pylons.**",
                icon_url: message.author.displayAvatarURL({ dynamic: true })
            },
            description: errorMessage
        });
    };

    public clientPermissionsMissing(client: MatrixClient, errorMessage: string, message: Message) {
        client.util.embed({
            color: client.util.defaultEmbedColour,
            author: {
                name: "Looks like I'm missing permissions in the server! Party time's over.",
                icon_url: message.author.displayAvatarURL({ dynamic: true})
            },
            description: errorMessage
        });
    };

    public ownerOnly(client: MatrixClient, errorMessage: string, message: Message) {
        client.util.embed({
            color: client.util.defaultEmbedColour, 
            author: {
                name: "You have restricted access. This command is reserved for the VIP's only.",
                icon_url: message.author.displayAvatarURL({ dynamic: true })
            },
            description: errorMessage
        })
    }
};