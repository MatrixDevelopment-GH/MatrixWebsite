import { Collection } from "discord.js";
import { Update } from "./Interfaces";

const updates = new Collection<string, Update[]>();
if (!updates.get("updates")) updates.set("updates", []);

export default class Changelogs {
    public updates: Update[];
    public version: string;

    public constructor() {
        this.updates = updates.get("updates");
        this.version = "2.0.0";
    };

    public insert(update: Update): void {
        this.updates.push(update);
        updates.set("updates", this.updates);   
    };

    public delete(query: string): void {
        const queriedUpdate: Update = this.updates.find(update => update.name.toLowerCase() === query.toLowerCase());
        const updatedUpdates: Update[] = this.updates.filter(update => update.name.toLowerCase() !== queriedUpdate.name.toLowerCase());
        updates.set("updates", updatedUpdates);
    };

    public deleteAll(): void {
        updates.set("updates", []);
    };
};