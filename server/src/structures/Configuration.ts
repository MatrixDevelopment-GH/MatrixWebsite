import MatrixClient from "../client/Client";
import { ConfigurationOptions, ConfigURLs } from "./Interfaces";

export default class Configuration {
    public apiKey: string;
    public client: MatrixClient;
    public clientSecret: string;
    public databaseName: string;
    public defaultPrefix: string;
    public owners: string[];
    public token: string;
    public urls: ConfigURLs;
    public version: string;

    public constructor(client: MatrixClient, { apiKey, clientSecret, databaseName, defaultPrefix, owners, token, urls, version }: ConfigurationOptions) {
        this.apiKey = apiKey;
        this.client = client;
        this.clientSecret = clientSecret;
        this.databaseName = databaseName;
        this.defaultPrefix = defaultPrefix;
        this.owners = owners;
        this.token = token;
        this.urls = urls;
        this.version = version;
    };
};