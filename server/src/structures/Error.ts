import MatrixClient from "../client/Client";

const Messages = {
    // Module-related
    FILE_NOT_FOUND: (filename: string) => `File '${filename}' not found`,
    MODULE_NOT_FOUND: (constructor: string, id: string) => `${constructor} '${id}' does not exist`,
    ALREADY_LOADED: (constructor: string, id: string) => `${constructor} '${id}' is already loaded`,
    NOT_RELOADABLE: (constructor: string, id: string) => `${constructor} '${id}' is not reloadable`,
    INVALID_CLASS_TO_HANDLE: (given: string, expected: string) => `Class to handle ${given} is not a subclass of ${expected}`,

    // Command-related
    ALIAS_CONFLICT: (alias: string, id: string, conflict: string) => `Alias '${alias}' of '${id}' already exists on '${conflict}'`,

    // Options-related
    COMMAND_UTIL_EXPLICIT: "The command handler options `handleEdits` and `storeMessages` require the `commandUtil` option to be true",
    UNKNOWN_MATCH_TYPE: (match: string) => `Unknown match type '${match}'`,

    // Generic errors
    NOT_INSTANTIABLE: (constructor: string) => `${constructor} is not instantiable`,
    NOT_IMPLEMENTED: (constructor: string, method: string) => `${constructor}#${method} has not been implemented`,
    INVALID_TYPE: (name: string, expected: string, vowel: boolean = false) => `Value of '${name}' was not ${vowel ? "an" : "a"} ${expected}`
};

export default class MatrixError extends Error {
    public client: MatrixClient;
    public code: string;

    constructor(key: string, client: MatrixClient, ...args: any) {
        if (Messages[key] == null) throw new TypeError(`Error key '${key}' does not exist`);
        const message = typeof Messages[key] === "function" ? Messages[key](...args) : Messages[key];

        super(message);
        this.client = client;
        this.code = key;
    };

    get name() {
        return `${this.client.util.getTime()} | [ Matrix Client ] Error: ${this.code}`;
    };
};