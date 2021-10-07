import MatrixClient from "../client/Client";
import { ConfigurationOptions } from "./Interfaces";

export default class Configuration {
<<<<<<< HEAD
    public apiKey: string;
=======
>>>>>>> 651c87f501122c95d81b9d309ecda4cd774836d5
    public client: MatrixClient;
    public databaseName: string;
    public defaultPrefix: string;
    public owners: string[];
    public token: string;
    public version: string;

<<<<<<< HEAD
    public constructor(client: MatrixClient, { apiKey, databaseName, defaultPrefix, owners, token, version }: ConfigurationOptions) {
        this.apiKey = apiKey;
=======
    public constructor(client: MatrixClient, { databaseName, defaultPrefix, owners, token, version }: ConfigurationOptions) {
>>>>>>> 651c87f501122c95d81b9d309ecda4cd774836d5
        this.client = client;
        this.databaseName = databaseName;
        this.defaultPrefix = defaultPrefix;
        this.owners = owners;
        this.token = token;
        this.version = version;
    };
};