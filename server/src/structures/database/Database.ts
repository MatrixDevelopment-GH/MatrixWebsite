import { ConnectionManager } from "typeorm";

import PrefixModel from "./models/PrefixModel";

import { configOptions } from "../../client/Config";

const connectionManager: ConnectionManager = new ConnectionManager();
connectionManager.create({
    name: configOptions.databaseName,
    type: "sqlite",
    database: "./db.sqlite",
    entities: [
        PrefixModel
    ]
});

export default connectionManager;