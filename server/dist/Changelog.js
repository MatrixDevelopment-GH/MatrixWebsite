"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Changelogs = void 0;
const discord_js_1 = require("discord.js");
const updates = new discord_js_1.Collection();
if (!updates.get("updates"))
    updates.set("updates", []);
class Changelogs {
    constructor() {
        this.updates = updates.get("updates");
        // this.version = version;
    }
    ;
    insert(update) {
        this.updates.push(update);
        updates.set("updates", this.updates);
    }
    ;
    delete(query) {
        const queriedUpdate = this.updates.find(update => update.name.toLowerCase() === query.toLowerCase());
        const updatedUpdates = this.updates.filter(update => update.name.toLowerCase() !== queriedUpdate.name.toLowerCase());
        updates.set("updates", updatedUpdates);
    }
    ;
    deleteAll() {
        updates.set("updates", []);
    }
    ;
}
exports.Changelogs = Changelogs;
;
