import { CommandChannel } from "./Types";
import { CommandExceptions, CommandOptions, CommandPermissions } from "./Interfaces";
import { Message } from "discord.js";

import MatrixClient from "../client/Client";
import MatrixError from "./Error";

export default class Command {
    public aliases?: string[];
    public categoryID: string;
    public channel: CommandChannel;
    public cooldown: number;
    public description: string;
    public disabled: boolean;
    public examples: string[];
    public exceptions: CommandExceptions;
    public id: string;
    public permissions: CommandPermissions;
    public ownerOnly: boolean;
    public usage: string;

    public constructor(id: string, { aliases, categoryID, channel, cooldown, description, disabled, examples, exceptions, permissions, ownerOnly, usage }: CommandOptions) {
        this.aliases = aliases;
        this.categoryID = categoryID;
        this.channel = channel;
        this.cooldown = cooldown;
        this.description = description;
        this.disabled = disabled;
        this.examples = examples;
        this.exceptions = exceptions;
        this.id = id;
        this.permissions = permissions;
        this.ownerOnly = ownerOnly;
        this.usage = usage;
    };

    public async exec(_client: MatrixClient, _message: Message, _args: string[], _Discord: typeof import("discord.js")): Promise<any> {
        throw new MatrixError("NOT_IMPLEMENTED", _client, this.constructor.name, this.exec.name);
    };
};