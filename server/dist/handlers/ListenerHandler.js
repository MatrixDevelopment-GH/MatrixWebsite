"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const fs_1 = require("fs");
class ListenerHandler {
    constructor(client, { directory }) {
        this.client = client;
        this.directory = directory;
    }
    ;
    load() {
        for (const events of (0, fs_1.readdirSync)(this.directory)) {
            const eventFile = require(`${this.directory}/${events}`).default;
            const event = new eventFile();
            this.client.on(event.name, event.exec.bind(null, this.client));
        }
        ;
        return console.log(`${this.client.util.getTime()} | [ Listener Handler ] Loaded ${(0, fs_1.readdirSync)(this.directory).length} listener event(s)`);
    }
    ;
}
exports.default = ListenerHandler;
;
