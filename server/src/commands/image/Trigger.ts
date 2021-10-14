import Command from "../../structures/Command";

export default class TriggerCommand extends Command {
    public constructor() {
        super("trigger", {
            categoryID: "Image",
            channel: "all",
            cooldown: 3,
            description: "Generate a triggered gif of a user's avatar",
            
        })
    };
};