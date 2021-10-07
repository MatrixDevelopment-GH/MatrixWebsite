"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const discord_akairo_1 = require("discord-akairo");
class PingCommand extends discord_akairo_1.Command {
    constructor() {
        super("ping", {
            category: "Information",
            aliases: ["ping"],
            description: {
                content: "Check the latency of the ping to the Discord API.",
                usage: "ping",
                examples: ["ping"]
            }
        });
    }
    ;
    async exec(message) {
        const client = this.client;
        try {
            return message.channel.send({
                embeds: [
                    {
                        color: client.util.defaultEmbedColour,
                        description: `${client.util.emojis.loadingEmoji} **Pinging...**`
                    }
                ]
            })
                .then((msg) => {
                setTimeout(function () {
                    msg.delete();
                    return message.channel.send({
                        embeds: [
                            {
                                color: client.util.defaultEmbedColour,
                                description: `**:ping_pong: Pong! Discord websocket ping is:** \`${client.ws.ping.toFixed(2)}ms\``
                            }
                        ]
                    });
                }, 3000);
            })
                .catch((error) => console.log(`[ MatrixClient ] ${error.stack}`));
        }
        catch (error) {
            return console.log(`${client.util.time()}[ MatrixClient ] ${error.stack}`);
        }
        ;
    }
    ;
}
exports.default = PingCommand;
;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiUGluZy5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL3NyYy9jb21tYW5kcy9pbmZvcm1hdGlvbi9QaW5nLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7O0FBQUEsbURBQXlDO0FBSXpDLE1BQXFCLFdBQVksU0FBUSx3QkFBTztJQUM1QztRQUNJLEtBQUssQ0FBQyxNQUFNLEVBQUU7WUFDVixRQUFRLEVBQUUsYUFBYTtZQUN2QixPQUFPLEVBQUUsQ0FBQyxNQUFNLENBQUM7WUFDakIsV0FBVyxFQUFFO2dCQUNULE9BQU8sRUFBRSxtREFBbUQ7Z0JBQzVELEtBQUssRUFBRSxNQUFNO2dCQUNiLFFBQVEsRUFBRSxDQUFDLE1BQU0sQ0FBQzthQUNyQjtTQUNKLENBQUMsQ0FBQztJQUNQLENBQUM7SUFBQSxDQUFDO0lBRUssS0FBSyxDQUFDLElBQUksQ0FBQyxPQUFnQjtRQUM5QixNQUFNLE1BQU0sR0FBaUIsSUFBSSxDQUFDLE1BQXNCLENBQUM7UUFFekQsSUFBSTtZQUNBLE9BQU8sT0FBTyxDQUFDLE9BQU8sQ0FBQyxJQUFJLENBQUM7Z0JBQ3hCLE1BQU0sRUFBRTtvQkFDSjt3QkFDSSxLQUFLLEVBQUUsTUFBTSxDQUFDLElBQUksQ0FBQyxrQkFBa0I7d0JBQ3JDLFdBQVcsRUFBRSxHQUFHLE1BQU0sQ0FBQyxJQUFJLENBQUMsTUFBTSxDQUFDLFlBQVksaUJBQWlCO3FCQUNuRTtpQkFDSjthQUNKLENBQUM7aUJBQ0csSUFBSSxDQUFDLENBQUMsR0FBWSxFQUFFLEVBQUU7Z0JBQ25CLFVBQVUsQ0FBQztvQkFDUCxHQUFHLENBQUMsTUFBTSxFQUFFLENBQUM7b0JBQ2IsT0FBTyxPQUFPLENBQUMsT0FBTyxDQUFDLElBQUksQ0FBQzt3QkFDeEIsTUFBTSxFQUFFOzRCQUNKO2dDQUNJLEtBQUssRUFBRSxNQUFNLENBQUMsSUFBSSxDQUFDLGtCQUFrQjtnQ0FDckMsV0FBVyxFQUFFLHNEQUFzRCxNQUFNLENBQUMsRUFBRSxDQUFDLElBQUksQ0FBQyxPQUFPLENBQUMsQ0FBQyxDQUFDLE1BQU07NkJBQ3JHO3lCQUNKO3FCQUNKLENBQ0EsQ0FBQztnQkFDTixDQUFDLEVBQUUsSUFBSSxDQUFDLENBQUM7WUFDYixDQUFDLENBQUM7aUJBQ0QsS0FBSyxDQUFDLENBQUMsS0FBWSxFQUFFLEVBQUUsQ0FBQyxPQUFPLENBQUMsR0FBRyxDQUFDLG9CQUFvQixLQUFLLENBQUMsS0FBSyxFQUFFLENBQUMsQ0FBQyxDQUFDO1NBQ2hGO1FBQUMsT0FBTyxLQUFLLEVBQUU7WUFDWixPQUFPLE9BQU8sQ0FBQyxHQUFHLENBQUMsR0FBRyxNQUFNLENBQUMsSUFBSSxDQUFDLElBQUksRUFBRSxvQkFBb0IsS0FBSyxDQUFDLEtBQUssRUFBRSxDQUFDLENBQUM7U0FDOUU7UUFBQSxDQUFDO0lBQ04sQ0FBQztJQUFBLENBQUM7Q0FDTDtBQTVDRCw4QkE0Q0M7QUFBQSxDQUFDIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgQ29tbWFuZCB9IGZyb20gXCJkaXNjb3JkLWFrYWlyb1wiO1xyXG5pbXBvcnQgeyBNZXNzYWdlIH0gZnJvbSBcImRpc2NvcmQuanNcIjtcclxuaW1wb3J0IE1hdHJpeENsaWVudCBmcm9tIFwiLi4vLi4vY2xpZW50L0NsaWVudFwiO1xyXG5cclxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgUGluZ0NvbW1hbmQgZXh0ZW5kcyBDb21tYW5kIHtcclxuICAgIGNvbnN0cnVjdG9yKCkge1xyXG4gICAgICAgIHN1cGVyKFwicGluZ1wiLCB7XHJcbiAgICAgICAgICAgIGNhdGVnb3J5OiBcIkluZm9ybWF0aW9uXCIsXHJcbiAgICAgICAgICAgIGFsaWFzZXM6IFtcInBpbmdcIl0sXHJcbiAgICAgICAgICAgIGRlc2NyaXB0aW9uOiB7XHJcbiAgICAgICAgICAgICAgICBjb250ZW50OiBcIkNoZWNrIHRoZSBsYXRlbmN5IG9mIHRoZSBwaW5nIHRvIHRoZSBEaXNjb3JkIEFQSS5cIixcclxuICAgICAgICAgICAgICAgIHVzYWdlOiBcInBpbmdcIixcclxuICAgICAgICAgICAgICAgIGV4YW1wbGVzOiBbXCJwaW5nXCJdXHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9KTtcclxuICAgIH07XHJcblxyXG4gICAgcHVibGljIGFzeW5jIGV4ZWMobWVzc2FnZTogTWVzc2FnZSk6IFByb21pc2U8dm9pZCB8IE1lc3NhZ2U+IHtcclxuICAgICAgICBjb25zdCBjbGllbnQ6IE1hdHJpeENsaWVudCA9IHRoaXMuY2xpZW50IGFzIE1hdHJpeENsaWVudDtcclxuXHJcbiAgICAgICAgdHJ5IHtcclxuICAgICAgICAgICAgcmV0dXJuIG1lc3NhZ2UuY2hhbm5lbC5zZW5kKHtcclxuICAgICAgICAgICAgICAgIGVtYmVkczogW1xyXG4gICAgICAgICAgICAgICAgICAgIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgY29sb3I6IGNsaWVudC51dGlsLmRlZmF1bHRFbWJlZENvbG91cixcclxuICAgICAgICAgICAgICAgICAgICAgICAgZGVzY3JpcHRpb246IGAke2NsaWVudC51dGlsLmVtb2ppcy5sb2FkaW5nRW1vaml9ICoqUGluZ2luZy4uLioqYFxyXG4gICAgICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgIF1cclxuICAgICAgICAgICAgfSlcclxuICAgICAgICAgICAgICAgIC50aGVuKChtc2c6IE1lc3NhZ2UpID0+IHtcclxuICAgICAgICAgICAgICAgICAgICBzZXRUaW1lb3V0KGZ1bmN0aW9uICgpIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgbXNnLmRlbGV0ZSgpO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gbWVzc2FnZS5jaGFubmVsLnNlbmQoe1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgZW1iZWRzOiBbXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBjb2xvcjogY2xpZW50LnV0aWwuZGVmYXVsdEVtYmVkQ29sb3VyLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBkZXNjcmlwdGlvbjogYCoqOnBpbmdfcG9uZzogUG9uZyEgRGlzY29yZCB3ZWJzb2NrZXQgcGluZyBpczoqKiBcXGAke2NsaWVudC53cy5waW5nLnRvRml4ZWQoMil9bXNcXGBgXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgXVxyXG4gICAgICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICk7XHJcbiAgICAgICAgICAgICAgICAgICAgfSwgMzAwMCk7XHJcbiAgICAgICAgICAgICAgICB9KVxyXG4gICAgICAgICAgICAgICAgLmNhdGNoKChlcnJvcjogRXJyb3IpID0+IGNvbnNvbGUubG9nKGBbIE1hdHJpeENsaWVudCBdICR7ZXJyb3Iuc3RhY2t9YCkpO1xyXG4gICAgICAgIH0gY2F0Y2ggKGVycm9yKSB7XHJcbiAgICAgICAgICAgIHJldHVybiBjb25zb2xlLmxvZyhgJHtjbGllbnQudXRpbC50aW1lKCl9WyBNYXRyaXhDbGllbnQgXSAke2Vycm9yLnN0YWNrfWApO1xyXG4gICAgICAgIH07XHJcbiAgICB9O1xyXG59OyJdfQ==