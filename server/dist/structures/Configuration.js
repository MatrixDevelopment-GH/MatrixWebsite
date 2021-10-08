"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Configuration {
    constructor(client, { clientSecret, databaseName, defaultPrefix, owners, token, version }) {
        this.client = client;
        this.clientSecret = clientSecret;
        this.databaseName = databaseName;
        this.defaultPrefix = defaultPrefix;
        this.owners = owners;
        this.token = token;
        this.version = version;
    }
    ;
}
exports.default = Configuration;
;
