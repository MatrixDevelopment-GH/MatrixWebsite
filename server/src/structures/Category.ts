import Collection from "@discordjs/collection";
import Command from "./Command";

export default class Category {
    public commands: Collection<string, Command>;
    public disabled: boolean;
    public id: string;
    
    constructor(id: string, commands: Collection<string, Command>, disabled: boolean) {
        this.commands = commands;
        this.disabled = disabled;
        this.id = id;
    };  
};