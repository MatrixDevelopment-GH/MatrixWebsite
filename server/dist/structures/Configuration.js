"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Configuration {
    constructor(client, { clientSecret, databaseName, defaultPrefix, owners, token, version, webhooks }) {
        this.client = client;
        this.clientSecret = clientSecret;
        this.databaseName = databaseName;
        this.defaultPrefix = defaultPrefix;
        this.owners = owners;
        this.token = token;
        this.version = version;
        this.webhooks = webhooks;
    }
    ;
}
exports.default = Configuration;
;
