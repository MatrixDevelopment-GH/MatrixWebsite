import MatrixClient from "../client/Client";
import { ConfigurationOptions } from "./Interfaces";

export default class Configuration {
    public apiKey: string;
    public client: MatrixClient;
    public databaseName: string;
    public defaultPrefix: string;
    public owners: string[];
    public token: string;
    public version: string;

    public constructor(client: MatrixClient, { apiKey, databaseName, defaultPrefix, owners, token, version }: ConfigurationOptions) {
        this.apiKey = apiKey;
        this.client = client;
        this.databaseName = databaseName;
        this.defaultPrefix = defaultPrefix;
        this.owners = owners;
        this.token = token;
        this.version = version;
    };
};