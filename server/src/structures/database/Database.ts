import { ConnectionManager } from "typeorm";

import ActionModel from "./models/ActionModel";
import PrefixModel from "./models/PrefixModel";

import { configOptions } from "../../client/Config";

const connectionManager: ConnectionManager = new ConnectionManager();
connectionManager.create({
    name: configOptions.databaseName,
    type: "sqlite",
    database: "./db.sqlite",
    entities: [
        ActionModel,
        PrefixModel
    ]
});

export default connectionManager;