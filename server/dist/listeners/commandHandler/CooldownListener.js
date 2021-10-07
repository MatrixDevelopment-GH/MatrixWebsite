"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const discord_akairo_1 = require("discord-akairo");
class CooldownListener extends discord_akairo_1.Listener {
    constructor() {
        super("cooldown", {
            emitter: "commandHandler",
            event: "cooldown",
            category: "commandHandler"
        });
    }
    ;
    async exec(message, command, remaining) {
        const client = this.client;
        return message.channel.send({
            embeds: [
                {
                    color: client.util.defaultEmbedColour,
                    description: `<:time:795827549044473956> ${message.author}, please wait **${Math.floor(remaining / 1000)}** second(s) before reusing the \`${command.id}\` command.`
                }
            ]
        });
    }
    ;
}
exports.default = CooldownListener;
;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiQ29vbGRvd25MaXN0ZW5lci5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL3NyYy9saXN0ZW5lcnMvY29tbWFuZEhhbmRsZXIvQ29vbGRvd25MaXN0ZW5lci50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOztBQUFBLG1EQUFtRDtBQUluRCxNQUFxQixnQkFBaUIsU0FBUSx5QkFBUTtJQUNsRDtRQUNJLEtBQUssQ0FBQyxVQUFVLEVBQUU7WUFDZCxPQUFPLEVBQUUsZ0JBQWdCO1lBQ3pCLEtBQUssRUFBRSxVQUFVO1lBQ2pCLFFBQVEsRUFBRSxnQkFBZ0I7U0FDN0IsQ0FBQyxDQUFDO0lBQ1AsQ0FBQztJQUFBLENBQUM7SUFFSyxLQUFLLENBQUMsSUFBSSxDQUFDLE9BQWdCLEVBQUUsT0FBZ0IsRUFBRSxTQUFpQjtRQUNuRSxNQUFNLE1BQU0sR0FBaUIsSUFBSSxDQUFDLE1BQXNCLENBQUM7UUFFekQsT0FBTyxPQUFPLENBQUMsT0FBTyxDQUFDLElBQUksQ0FBQztZQUN4QixNQUFNLEVBQUU7Z0JBQ0o7b0JBQ0ksS0FBSyxFQUFFLE1BQU0sQ0FBQyxJQUFJLENBQUMsa0JBQWtCO29CQUNyQyxXQUFXLEVBQUUsOEJBQThCLE9BQU8sQ0FBQyxNQUFNLG1CQUFtQixJQUFJLENBQUMsS0FBSyxDQUFDLFNBQVMsR0FBRyxJQUFJLENBQUMscUNBQXFDLE9BQU8sQ0FBQyxFQUFFLGFBQWE7aUJBQ3ZLO2FBQ0o7U0FDSixDQUFDLENBQUM7SUFDUCxDQUFDO0lBQUEsQ0FBQztDQUNMO0FBckJELG1DQXFCQztBQUFBLENBQUMiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBDb21tYW5kLCBMaXN0ZW5lciB9IGZyb20gXCJkaXNjb3JkLWFrYWlyb1wiO1xyXG5pbXBvcnQgeyBNZXNzYWdlIH0gZnJvbSBcImRpc2NvcmQuanNcIjtcclxuaW1wb3J0IE1hdHJpeENsaWVudCBmcm9tIFwiLi4vLi4vY2xpZW50L0NsaWVudFwiO1xyXG5cclxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgQ29vbGRvd25MaXN0ZW5lciBleHRlbmRzIExpc3RlbmVyIHtcclxuICAgIHB1YmxpYyBjb25zdHJ1Y3RvcigpIHtcclxuICAgICAgICBzdXBlcihcImNvb2xkb3duXCIsIHtcclxuICAgICAgICAgICAgZW1pdHRlcjogXCJjb21tYW5kSGFuZGxlclwiLFxyXG4gICAgICAgICAgICBldmVudDogXCJjb29sZG93blwiLFxyXG4gICAgICAgICAgICBjYXRlZ29yeTogXCJjb21tYW5kSGFuZGxlclwiXHJcbiAgICAgICAgfSk7XHJcbiAgICB9O1xyXG5cclxuICAgIHB1YmxpYyBhc3luYyBleGVjKG1lc3NhZ2U6IE1lc3NhZ2UsIGNvbW1hbmQ6IENvbW1hbmQsIHJlbWFpbmluZzogbnVtYmVyKSB7XHJcbiAgICAgICAgY29uc3QgY2xpZW50OiBNYXRyaXhDbGllbnQgPSB0aGlzLmNsaWVudCBhcyBNYXRyaXhDbGllbnQ7XHJcblxyXG4gICAgICAgIHJldHVybiBtZXNzYWdlLmNoYW5uZWwuc2VuZCh7XHJcbiAgICAgICAgICAgIGVtYmVkczogW1xyXG4gICAgICAgICAgICAgICAge1xyXG4gICAgICAgICAgICAgICAgICAgIGNvbG9yOiBjbGllbnQudXRpbC5kZWZhdWx0RW1iZWRDb2xvdXIsXHJcbiAgICAgICAgICAgICAgICAgICAgZGVzY3JpcHRpb246IGA8OnRpbWU6Nzk1ODI3NTQ5MDQ0NDczOTU2PiAke21lc3NhZ2UuYXV0aG9yfSwgcGxlYXNlIHdhaXQgKioke01hdGguZmxvb3IocmVtYWluaW5nIC8gMTAwMCl9Kiogc2Vjb25kKHMpIGJlZm9yZSByZXVzaW5nIHRoZSBcXGAke2NvbW1hbmQuaWR9XFxgIGNvbW1hbmQuYFxyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICBdXHJcbiAgICAgICAgfSk7XHJcbiAgICB9O1xyXG59OyJdfQ==