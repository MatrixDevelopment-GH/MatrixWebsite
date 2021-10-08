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
Object.defineProperty(exports, "__esModule", { value: true });
const discord_akairo_1 = require("discord-akairo");
class PrivateInhibitor extends discord_akairo_1.Inhibitor {
    constructor() {
        super("ownerOnly", {
            reason: "ownerOnly",
            category: "client",
            priority: 2
        });
    }
    ;
    exec(message, command) {
        return __awaiter(this, void 0, void 0, function* () {
            return command.ownerOnly && !this.client.ownerID.includes(message.author.id) ? true : false;
        });
    }
    ;
}
exports.default = PrivateInhibitor;
;
