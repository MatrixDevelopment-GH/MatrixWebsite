import { ListenerOptions } from "../structures/Interfaces";

import MatrixClient from "../client/Client";
import MatrixError from "./Error";
import { ListenerType } from "./Types";

export default class Listener {
    public categoryID: string;
    public emitter: string;
    public id: string;
    public name: string;

    public constructor(id: ListenerType, { categoryID, emitter, name }: ListenerOptions) {
        this.categoryID = categoryID;
        this.emitter = emitter;
        this.id = id;
        this.name = name;
    };

    public async exec(_client: MatrixClient, ...args: any[]): Promise<any> {
        throw new MatrixError("NOT_IMPLEMENTED", _client, this.constructor.name, this.exec.name);
    };
};