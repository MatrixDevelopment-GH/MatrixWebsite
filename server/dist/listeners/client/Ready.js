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
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiUmVhZHkuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9zcmMvbGlzdGVuZXJzL2NsaWVudC9SZWFkeS50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7OztBQUFBLG1EQUFxRTtBQUNyRSwyQ0FBcUM7QUFDckMsd0RBQWdDO0FBR2hDLE1BQXFCLGFBQWMsU0FBUSx5QkFBUTtJQUMvQztRQUNJLEtBQUssQ0FBQyxPQUFPLEVBQUU7WUFDWCxRQUFRLEVBQUUsUUFBUTtZQUNsQixPQUFPLEVBQUUsUUFBUTtZQUNqQixLQUFLLEVBQUUsT0FBTztTQUNqQixDQUFDLENBQUM7SUFDUCxDQUFDO0lBQUEsQ0FBQztJQUVLLEtBQUssQ0FBQyxJQUFJO1FBQ2IsTUFBTSxNQUFNLEdBQWlCLElBQUksQ0FBQyxNQUFzQixDQUFDO1FBRXpELElBQUk7WUFDQSxNQUFNLFFBQVEsR0FBRztnQkFDYixRQUFRLEVBQUUsUUFBUTtnQkFDbEIsTUFBTSxFQUFFLE1BQU07Z0JBQ2QsS0FBSyxFQUFFLGdCQUFnQjtnQkFDdkIsV0FBVyxFQUFFLFNBQVM7YUFDekIsQ0FBQztZQUVGLE9BQU8sQ0FBQyxHQUFHLENBQUMsR0FBRyxNQUFNLENBQUMsSUFBSSxDQUFDLElBQUksRUFBRSxpREFBaUQsd0JBQWMsS0FBSyxNQUFNLENBQUMsSUFBSSxDQUFDLElBQUksRUFBRSx5Q0FBeUMsb0JBQU8sRUFBRSxDQUFDLENBQUM7WUFDM0ssTUFBTSxDQUFDLElBQUksQ0FBQyxXQUFXLENBQUM7Z0JBQ3BCLFVBQVUsRUFBRTtvQkFDUjt3QkFDSSxJQUFJLEVBQUUsR0FBRyxNQUFNLENBQUMsTUFBTSxDQUFDLEtBQUssQ0FBQyxJQUFJLGNBQWMsTUFBTSxDQUFDLE1BQU0sQ0FBQyxhQUFhLE1BQU07d0JBQ2hGLElBQUksRUFBRSxVQUFVO3FCQUNuQjtpQkFDSjtnQkFDRCxNQUFNLEVBQUUsUUFBUTthQUNuQixDQUFDLENBQUM7WUFFSCxJQUFJLGFBQUcsQ0FBQyxNQUFNLENBQUMsQ0FBQyxLQUFLLEVBQUUsQ0FBQztZQUV4QixPQUFPLE9BQU8sQ0FBQyxHQUFHLENBQUMsR0FBRyxNQUFNLENBQUMsSUFBSSxDQUFDLElBQUksRUFBRSx1QkFBdUIsTUFBTSxDQUFDLElBQUksQ0FBQyxHQUFHLGtDQUFrQyxRQUFRLENBQUMsTUFBTSxDQUFDLElBQUksQ0FBQyxRQUFRLENBQUMsTUFBTSxDQUFDLHNCQUFzQixNQUFNLENBQUMsRUFBRSxDQUFDLElBQUksQ0FBQyxPQUFPLENBQUMsQ0FBQyxDQUFDLElBQUksQ0FBQyxDQUFDO1NBQzdNO1FBQUMsT0FBTyxLQUFLLEVBQUU7WUFDWixPQUFPLE9BQU8sQ0FBQyxHQUFHLENBQUMsR0FBRyxNQUFNLENBQUMsSUFBSSxDQUFDLElBQUksRUFBRSx5QkFBeUIsS0FBSyxDQUFDLEtBQUssRUFBRSxDQUFDLENBQUM7U0FDbkY7UUFBQSxDQUFDO0lBQ04sQ0FBQztJQUFBLENBQUM7Q0FDTDtBQXRDRCxnQ0FzQ0M7QUFBQSxDQUFDIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgTGlzdGVuZXIsIHZlcnNpb24gYXMgYWthaXJvX3ZlcnNpb24gfSBmcm9tIFwiZGlzY29yZC1ha2Fpcm9cIjtcclxuaW1wb3J0IHsgdmVyc2lvbiB9IGZyb20gXCJkaXNjb3JkLmpzXCI7XHJcbmltcG9ydCBBUEkgZnJvbSBcIi4uLy4uL0FQSS9BUElcIjtcclxuaW1wb3J0IE1hdHJpeENsaWVudCBmcm9tIFwiLi4vLi4vY2xpZW50L0NsaWVudFwiO1xyXG5cclxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgUmVhZHlMaXN0ZW5lciBleHRlbmRzIExpc3RlbmVyIHtcclxuICAgIHB1YmxpYyBjb25zdHJ1Y3RvcigpIHtcclxuICAgICAgICBzdXBlcihcInJlYWR5XCIsIHtcclxuICAgICAgICAgICAgY2F0ZWdvcnk6IFwiY2xpZW50XCIsXHJcbiAgICAgICAgICAgIGVtaXR0ZXI6IFwiY2xpZW50XCIsXHJcbiAgICAgICAgICAgIGV2ZW50OiBcInJlYWR5XCJcclxuICAgICAgICB9KTtcclxuICAgIH07XHJcblxyXG4gICAgcHVibGljIGFzeW5jIGV4ZWMoKTogUHJvbWlzZTx2b2lkPiB7XHJcbiAgICAgICAgY29uc3QgY2xpZW50OiBNYXRyaXhDbGllbnQgPSB0aGlzLmNsaWVudCBhcyBNYXRyaXhDbGllbnQ7XHJcblxyXG4gICAgICAgIHRyeSB7XHJcbiAgICAgICAgICAgIGNvbnN0IHN0YXR1c2VzID0ge1xyXG4gICAgICAgICAgICAgICAgXCJvbmxpbmVcIjogXCJPbmxpbmVcIixcclxuICAgICAgICAgICAgICAgIFwiaWRsZVwiOiBcIklkbGVcIixcclxuICAgICAgICAgICAgICAgIFwiZG5kXCI6IFwiRG8gTm90IERpc3R1cmJcIixcclxuICAgICAgICAgICAgICAgIFwiaW52aXNpYmxlXCI6IFwiT2ZmbGluZVwiXHJcbiAgICAgICAgICAgIH07XHJcblxyXG4gICAgICAgICAgICBjb25zb2xlLmxvZyhgJHtjbGllbnQudXRpbC50aW1lKCl9IHwgWyBkaXNjb3JkLWFrYWlybyBdIGRpc2NvcmQtYWthaXJvIFZlcnNpb246ICR7YWthaXJvX3ZlcnNpb259XFxuJHtjbGllbnQudXRpbC50aW1lKCl9IHwgWyBkaXNjb3JkLmpzIF0gZGlzY29yZC52cyBWZXJzaW9uOiAke3ZlcnNpb259YCk7XHJcbiAgICAgICAgICAgIGNsaWVudC51c2VyLnNldFByZXNlbmNlKHtcclxuICAgICAgICAgICAgICAgIGFjdGl2aXRpZXM6IFtcclxuICAgICAgICAgICAgICAgICAgICB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIG5hbWU6IGAke2NsaWVudC5ndWlsZHMuY2FjaGUuc2l6ZX0gc2VydmVycyB8ICR7Y2xpZW50LmNvbmZpZy5kZWZhdWx0UHJlZml4fWhlbHBgLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICB0eXBlOiBcIldBVENISU5HXCJcclxuICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICBdLFxyXG4gICAgICAgICAgICAgICAgc3RhdHVzOiBcIm9ubGluZVwiXHJcbiAgICAgICAgICAgIH0pO1xyXG5cclxuICAgICAgICAgICAgbmV3IEFQSShjbGllbnQpLnN0YXJ0KCk7XHJcblxyXG4gICAgICAgICAgICByZXR1cm4gY29uc29sZS5sb2coYCR7Y2xpZW50LnV0aWwudGltZSgpfSB8IFsgTWF0cml4Q2xpZW50IF0gJHtjbGllbnQudXNlci50YWd9IGlzIHJlYWR5IGFuZCBvbmxpbmUgfCBTdGF0dXM6ICR7c3RhdHVzZXNbY2xpZW50LnVzZXIucHJlc2VuY2Uuc3RhdHVzXX0gfCBXZWJzb2NrZXQgUGluZzogJHtjbGllbnQud3MucGluZy50b0ZpeGVkKDIpfW1zYCk7IFxyXG4gICAgICAgIH0gY2F0Y2ggKGVycm9yKSB7XHJcbiAgICAgICAgICAgIHJldHVybiBjb25zb2xlLmxvZyhgJHtjbGllbnQudXRpbC50aW1lKCl9IHwgWyBNYXRyaXggQ2xpZW50IF06ICR7ZXJyb3Iuc3RhY2t9YCk7XHJcbiAgICAgICAgfTtcclxuICAgIH07XHJcbn07Il19
