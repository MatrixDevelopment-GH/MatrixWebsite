"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const typeorm_1 = require("typeorm");
const ActionModel_1 = __importDefault(require("./models/ActionModel"));
const PrefixModel_1 = __importDefault(require("./models/PrefixModel"));
const Config_1 = require("../../client/Config");
const connectionManager = new typeorm_1.ConnectionManager();
connectionManager.create({
    name: Config_1.configOptions.databaseName,
    type: "sqlite",
    database: "./db.sqlite",
    entities: [
        ActionModel_1.default,
        PrefixModel_1.default
    ]
});
exports.default = connectionManager;
