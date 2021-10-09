import Listener from "../structures/Listener";
import MatrixClient from "../client/Client";

import { readdirSync } from "fs";

export default class ListenerHandler {
    public client: MatrixClient;
    private directory: string;
    constructor(client: MatrixClient, { directory }: { directory: string}) {
        this.client = client;
        this.directory = directory;
    };

    public load() {
        for (const events of readdirSync(this.directory)) {
            const eventFile = require(`${this.directory}/${events}`).default;
            const event: Listener = new eventFile();
            this.client.on(event.name, event.exec.bind(null, this.client));
        };
    
        return console.log(`${this.client.util.getTime()} | [ Listener Handler ] Loaded ${readdirSync(this.directory).length} listener event(s)`);
    };
};