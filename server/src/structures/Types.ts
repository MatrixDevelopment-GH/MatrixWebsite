import Command from "./Command";
import MatrixClient from "../client/Client";

import { Message, MessageCollectorOptions } from "discord.js";

export type ArgumentOptions = MessageCollectorOptions & {
    client: MatrixClient;
    command: Command;
    errorMessage: string;
    message: Message;
};

export type ActionType = "mute" | "tempmute" | "warn" | "kick" | "ban" | "tempban";
export type CommandChannel = "guild" | "dm" | "all";
export type DefaultOptions = "true" | "false";

/**
export type ErrorCode =
    // Module-related
    | "FILE_NOT_FOUND"
    | "MODULE_NOT_FOUND"
    | "ALREADY_LOADED"
    | "NOT_RELOADABLE"
    | "INVALID_CLASS_TO_HANDLE"

    // Command-related
    | "ALIAS_CONFLICT"

    // Options-related
    | "COMMAND_UTIL_EXPLICIT"
    | "UNKNOWN_MATCH_TYPE"

    // Generic errors
    | "NOT_INSTANTIABLE"
    | "NOT_IMPLEMENTED"
    | "INVALID_TYPE"
**/

export type ListenerType =
    // discord.js Events
    | "applicationCommandCreate"
    | "applicationCommandDelete"
    | "applicationCommandUpdate"
    | "channelCreate"
    | "channelDelete"
    | "channelPinsUpdate"
    | "channelUpdate"
    | "debug"
    | "emojiCreate"
    | "emojiDelete"
    | "emojiUpdate"
    | "error"
    | "guildBanAdd"
    | "guildBanRemove"
    | "guildCreate"
    | "guildDelete"
    | "guildIntegrationsUpdate"
    | "guildMemberAdd"
    | "guildMemberAvailable"
    | "guildMemberRemove"
    | "guildMembersChunk"
    | "guildMemberUpdate"
    | "guildUnavailable"
    | "guildUpdate"
    | "interaction"
    | "interactionCreate"
    | "invalidated"
    | "invalidRequestWarning"
    | "inviteCreate"
    | "inviteDelete"
    | "message"
    | "messageCreate"
    | "messageDelete"
    | "messageDeleteBulk"
    | "messageReactionAdd"
    | "messageReactionRemove"
    | "messageReactionRemoveAll"
    | "messageReactionRemoveEmoji"
    | "messageUpdate"
    | "presenceUpdate"
    | "rateLimit"
    | "ready"
    | "roleCreate"
    | "roleDelete"
    | "roleUpdate"
    | "shardDisconnect"
    | "shardError"
    | "shardReady"
    | "shardReonnecting"
    | "shardResume"
    | "stageInstanceCreate"
    | "stageInstanceDelete"
    | "stageInstanceUpdate"
    | "stickerCreate"
    | "stickerDelete"
    | "stickerUpdate"
    | "threadCreate"
    | "threadDelete"
    | "threadListSync"
    | "threadMembersUpdate"
    | "threadMemberUpdate"
    | "typingStart"
    | "userUpdate"
    | "voiceStateUpdate"
    | "warn"
    | "webhookUpdate"