import { Listener } from "discord-akairo";

import MatrixClient from "../../client/Client";

export default class UnhandledRejectionListener extends Listener {
    public constructor() {
        super("unhandledRejection", {
            category: "process",
            emitter: "process",
            event: "unhandledRejection"
        });
    };

    public async exec(error: Error): Promise<void> {
        const client: MatrixClient = this.client as MatrixClient;
        return console.log(`${client.util.time()} | [ Matrix Client ] ${error.stack}`);
    };
};