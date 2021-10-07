"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const discord_akairo_1 = require("discord-akairo");
const discord_js_1 = require("discord.js");
const API_1 = __importDefault(require("../../API/API"));
class ReadyListener extends discord_akairo_1.Listener {
    constructor() {
        super("ready", {
            category: "client",
            emitter: "client",
            event: "ready"
        });
    }
    ;
    async exec() {
        const client = this.client;
        try {
            const statuses = {
                "online": "Online",
                "idle": "Idle",
                "dnd": "Do Not Disturb",
                "invisible": "Offline"
            };
            console.log(`${client.util.time()} | [ discord-akairo ] discord-akairo Version: ${discord_akairo_1.version}\n${client.util.time()} | [ discord.js ] discord.vs Version: ${discord_js_1.version}`);
            client.user.setPresence({
                activities: [
                    {
                        name: `${client.guilds.cache.size} servers | ${client.config.defaultPrefix}help`,
                        type: "WATCHING"
                    }
                ],
                status: "online"
            });
            new API_1.default(client).start();
            return console.log(`${client.util.time()} | [ MatrixClient ] ${client.user.tag} is ready and online | Status: ${statuses[client.user.presence.status]} | Websocket Ping: ${client.ws.ping.toFixed(2)}ms`);
        }
        catch (error) {
            return console.log(`${client.util.time()} | [ Matrix Client ]: ${error.stack}`);
        }
        ;
    }
    ;
}
exports.default = ReadyListener;
;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiUmVhZHkuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9saXN0ZW5lcnMvY2xpZW50L1JlYWR5LnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7O0FBQUEsbURBQXFFO0FBQ3JFLDJDQUFxQztBQUNyQyx3REFBZ0M7QUFHaEMsTUFBcUIsYUFBYyxTQUFRLHlCQUFRO0lBQy9DO1FBQ0ksS0FBSyxDQUFDLE9BQU8sRUFBRTtZQUNYLFFBQVEsRUFBRSxRQUFRO1lBQ2xCLE9BQU8sRUFBRSxRQUFRO1lBQ2pCLEtBQUssRUFBRSxPQUFPO1NBQ2pCLENBQUMsQ0FBQztJQUNQLENBQUM7SUFBQSxDQUFDO0lBRUssS0FBSyxDQUFDLElBQUk7UUFDYixNQUFNLE1BQU0sR0FBaUIsSUFBSSxDQUFDLE1BQXNCLENBQUM7UUFFekQsSUFBSTtZQUNBLE1BQU0sUUFBUSxHQUFHO2dCQUNiLFFBQVEsRUFBRSxRQUFRO2dCQUNsQixNQUFNLEVBQUUsTUFBTTtnQkFDZCxLQUFLLEVBQUUsZ0JBQWdCO2dCQUN2QixXQUFXLEVBQUUsU0FBUzthQUN6QixDQUFDO1lBRUYsT0FBTyxDQUFDLEdBQUcsQ0FBQyxHQUFHLE1BQU0sQ0FBQyxJQUFJLENBQUMsSUFBSSxFQUFFLGlEQUFpRCx3QkFBYyxLQUFLLE1BQU0sQ0FBQyxJQUFJLENBQUMsSUFBSSxFQUFFLHlDQUF5QyxvQkFBTyxFQUFFLENBQUMsQ0FBQztZQUMzSyxNQUFNLENBQUMsSUFBSSxDQUFDLFdBQVcsQ0FBQztnQkFDcEIsVUFBVSxFQUFFO29CQUNSO3dCQUNJLElBQUksRUFBRSxHQUFHLE1BQU0sQ0FBQyxNQUFNLENBQUMsS0FBSyxDQUFDLElBQUksY0FBYyxNQUFNLENBQUMsTUFBTSxDQUFDLGFBQWEsTUFBTTt3QkFDaEYsSUFBSSxFQUFFLFVBQVU7cUJBQ25CO2lCQUNKO2dCQUNELE1BQU0sRUFBRSxRQUFRO2FBQ25CLENBQUMsQ0FBQztZQUVILElBQUksYUFBRyxDQUFDLE1BQU0sQ0FBQyxDQUFDLEtBQUssRUFBRSxDQUFDO1lBRXhCLE9BQU8sT0FBTyxDQUFDLEdBQUcsQ0FBQyxHQUFHLE1BQU0sQ0FBQyxJQUFJLENBQUMsSUFBSSxFQUFFLHVCQUF1QixNQUFNLENBQUMsSUFBSSxDQUFDLEdBQUcsa0NBQWtDLFFBQVEsQ0FBQyxNQUFNLENBQUMsSUFBSSxDQUFDLFFBQVEsQ0FBQyxNQUFNLENBQUMsc0JBQXNCLE1BQU0sQ0FBQyxFQUFFLENBQUMsSUFBSSxDQUFDLE9BQU8sQ0FBQyxDQUFDLENBQUMsSUFBSSxDQUFDLENBQUM7U0FDN007UUFBQyxPQUFPLEtBQUssRUFBRTtZQUNaLE9BQU8sT0FBTyxDQUFDLEdBQUcsQ0FBQyxHQUFHLE1BQU0sQ0FBQyxJQUFJLENBQUMsSUFBSSxFQUFFLHlCQUF5QixLQUFLLENBQUMsS0FBSyxFQUFFLENBQUMsQ0FBQztTQUNuRjtRQUFBLENBQUM7SUFDTixDQUFDO0lBQUEsQ0FBQztDQUNMO0FBdENELGdDQXNDQztBQUFBLENBQUMiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBMaXN0ZW5lciwgdmVyc2lvbiBhcyBha2Fpcm9fdmVyc2lvbiB9IGZyb20gXCJkaXNjb3JkLWFrYWlyb1wiO1xyXG5pbXBvcnQgeyB2ZXJzaW9uIH0gZnJvbSBcImRpc2NvcmQuanNcIjtcclxuaW1wb3J0IEFQSSBmcm9tIFwiLi4vLi4vQVBJL0FQSVwiO1xyXG5pbXBvcnQgTWF0cml4Q2xpZW50IGZyb20gXCIuLi8uLi9jbGllbnQvQ2xpZW50XCI7XHJcblxyXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBSZWFkeUxpc3RlbmVyIGV4dGVuZHMgTGlzdGVuZXIge1xyXG4gICAgcHVibGljIGNvbnN0cnVjdG9yKCkge1xyXG4gICAgICAgIHN1cGVyKFwicmVhZHlcIiwge1xyXG4gICAgICAgICAgICBjYXRlZ29yeTogXCJjbGllbnRcIixcclxuICAgICAgICAgICAgZW1pdHRlcjogXCJjbGllbnRcIixcclxuICAgICAgICAgICAgZXZlbnQ6IFwicmVhZHlcIlxyXG4gICAgICAgIH0pO1xyXG4gICAgfTtcclxuXHJcbiAgICBwdWJsaWMgYXN5bmMgZXhlYygpOiBQcm9taXNlPHZvaWQ+IHtcclxuICAgICAgICBjb25zdCBjbGllbnQ6IE1hdHJpeENsaWVudCA9IHRoaXMuY2xpZW50IGFzIE1hdHJpeENsaWVudDtcclxuXHJcbiAgICAgICAgdHJ5IHtcclxuICAgICAgICAgICAgY29uc3Qgc3RhdHVzZXMgPSB7XHJcbiAgICAgICAgICAgICAgICBcIm9ubGluZVwiOiBcIk9ubGluZVwiLFxyXG4gICAgICAgICAgICAgICAgXCJpZGxlXCI6IFwiSWRsZVwiLFxyXG4gICAgICAgICAgICAgICAgXCJkbmRcIjogXCJEbyBOb3QgRGlzdHVyYlwiLFxyXG4gICAgICAgICAgICAgICAgXCJpbnZpc2libGVcIjogXCJPZmZsaW5lXCJcclxuICAgICAgICAgICAgfTtcclxuXHJcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKGAke2NsaWVudC51dGlsLnRpbWUoKX0gfCBbIGRpc2NvcmQtYWthaXJvIF0gZGlzY29yZC1ha2Fpcm8gVmVyc2lvbjogJHtha2Fpcm9fdmVyc2lvbn1cXG4ke2NsaWVudC51dGlsLnRpbWUoKX0gfCBbIGRpc2NvcmQuanMgXSBkaXNjb3JkLnZzIFZlcnNpb246ICR7dmVyc2lvbn1gKTtcclxuICAgICAgICAgICAgY2xpZW50LnVzZXIuc2V0UHJlc2VuY2Uoe1xyXG4gICAgICAgICAgICAgICAgYWN0aXZpdGllczogW1xyXG4gICAgICAgICAgICAgICAgICAgIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgbmFtZTogYCR7Y2xpZW50Lmd1aWxkcy5jYWNoZS5zaXplfSBzZXJ2ZXJzIHwgJHtjbGllbnQuY29uZmlnLmRlZmF1bHRQcmVmaXh9aGVscGAsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHR5cGU6IFwiV0FUQ0hJTkdcIlxyXG4gICAgICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgIF0sXHJcbiAgICAgICAgICAgICAgICBzdGF0dXM6IFwib25saW5lXCJcclxuICAgICAgICAgICAgfSk7XHJcblxyXG4gICAgICAgICAgICBuZXcgQVBJKGNsaWVudCkuc3RhcnQoKTtcclxuXHJcbiAgICAgICAgICAgIHJldHVybiBjb25zb2xlLmxvZyhgJHtjbGllbnQudXRpbC50aW1lKCl9IHwgWyBNYXRyaXhDbGllbnQgXSAke2NsaWVudC51c2VyLnRhZ30gaXMgcmVhZHkgYW5kIG9ubGluZSB8IFN0YXR1czogJHtzdGF0dXNlc1tjbGllbnQudXNlci5wcmVzZW5jZS5zdGF0dXNdfSB8IFdlYnNvY2tldCBQaW5nOiAke2NsaWVudC53cy5waW5nLnRvRml4ZWQoMil9bXNgKTsgXHJcbiAgICAgICAgfSBjYXRjaCAoZXJyb3IpIHtcclxuICAgICAgICAgICAgcmV0dXJuIGNvbnNvbGUubG9nKGAke2NsaWVudC51dGlsLnRpbWUoKX0gfCBbIE1hdHJpeCBDbGllbnQgXTogJHtlcnJvci5zdGFja31gKTtcclxuICAgICAgICB9O1xyXG4gICAgfTtcclxufTsiXX0=