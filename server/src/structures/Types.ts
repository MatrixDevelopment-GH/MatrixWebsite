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