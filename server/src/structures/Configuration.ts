import { ConfigurationOptions, ConfigURLs } from "./Interfaces";

import MatrixClient from "../client/Client";

export default class Configuration {
    public client: MatrixClient;
    public clientSecret: string;
    public databaseName: string;
    public defaultPrefix: string;
    public owners: string[];
    public token: string;
    public version: string;
    public webhooks: {
        botStatus: string
    };

    public constructor(client: MatrixClient, { clientSecret, databaseName, defaultPrefix, owners, token, version, webhooks }: ConfigurationOptions) {
        this.client = client;
        this.clientSecret = clientSecret;
        this.databaseName = databaseName;
        this.defaultPrefix = defaultPrefix;
        this.owners = owners;
        this.token = token;
        this.version = version;
        this.webhooks = webhooks;
    };
};