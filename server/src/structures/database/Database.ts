import { ConnectionManager } from "typeorm";

import ActionModel from "./models/ActionModel";
import PrefixModel from "./models/PrefixModel";
import LevelModel from "./models/LevelModel";

import { configOptions } from "../../client/Config";

const connectionManager: ConnectionManager = new ConnectionManager();
connectionManager.create({
    name: configOptions.databaseName,
    type: "sqlite",
    database: "./db.sqlite",
    entities: [
        ActionModel,
        PrefixModel,
        LevelModel
    ]
});

export default connectionManager;