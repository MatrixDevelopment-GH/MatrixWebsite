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
class Command {
    constructor(id, { aliases, categoryID, channel, cooldown, description, disabled, examples, exceptions, permissions, ownerOnly, usage }) {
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
    }
    ;
    exec(_client, _message, _args, _Discord) {
        return __awaiter(this, void 0, void 0, function* () {
            throw new Error_1.default("NOT_IMPLEMENTED", _client, this.constructor.name, this.exec.name);
        });
    }
    ;
}
exports.default = Command;
;
