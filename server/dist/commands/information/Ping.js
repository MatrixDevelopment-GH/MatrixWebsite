"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const discord_akairo_1 = require("discord-akairo");
class PingCommand extends discord_akairo_1.Command {
    constructor() {
        super("ping", {
            category: "Information",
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
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiUGluZy5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL2NvbW1hbmRzL2luZm9ybWF0aW9uL1BpbmcudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7QUFBQSxtREFBeUM7QUFJekMsTUFBcUIsV0FBWSxTQUFRLHdCQUFPO0lBQzVDO1FBQ0ksS0FBSyxDQUFDLE1BQU0sRUFBRTtZQUNWLFFBQVEsRUFBRSxhQUFhO1lBQ3ZCLFdBQVcsRUFBRTtnQkFDVCxPQUFPLEVBQUUsbURBQW1EO2dCQUM1RCxLQUFLLEVBQUUsTUFBTTtnQkFDYixRQUFRLEVBQUUsQ0FBQyxNQUFNLENBQUM7YUFDckI7U0FDSixDQUFDLENBQUM7SUFDUCxDQUFDO0lBQUEsQ0FBQztJQUVLLEtBQUssQ0FBQyxJQUFJLENBQUMsT0FBZ0I7UUFDOUIsTUFBTSxNQUFNLEdBQWlCLElBQUksQ0FBQyxNQUFzQixDQUFDO1FBRXpELElBQUk7WUFDQSxPQUFPLE9BQU8sQ0FBQyxPQUFPLENBQUMsSUFBSSxDQUFDO2dCQUN4QixNQUFNLEVBQUU7b0JBQ0o7d0JBQ0ksS0FBSyxFQUFFLE1BQU0sQ0FBQyxJQUFJLENBQUMsa0JBQWtCO3dCQUNyQyxXQUFXLEVBQUUsR0FBRyxNQUFNLENBQUMsSUFBSSxDQUFDLE1BQU0sQ0FBQyxZQUFZLGlCQUFpQjtxQkFDbkU7aUJBQ0o7YUFDSixDQUFDO2lCQUNHLElBQUksQ0FBQyxDQUFDLEdBQVksRUFBRSxFQUFFO2dCQUNuQixVQUFVLENBQUM7b0JBQ1AsR0FBRyxDQUFDLE1BQU0sRUFBRSxDQUFDO29CQUNiLE9BQU8sT0FBTyxDQUFDLE9BQU8sQ0FBQyxJQUFJLENBQUM7d0JBQ3hCLE1BQU0sRUFBRTs0QkFDSjtnQ0FDSSxLQUFLLEVBQUUsTUFBTSxDQUFDLElBQUksQ0FBQyxrQkFBa0I7Z0NBQ3JDLFdBQVcsRUFBRSxzREFBc0QsTUFBTSxDQUFDLEVBQUUsQ0FBQyxJQUFJLENBQUMsT0FBTyxDQUFDLENBQUMsQ0FBQyxNQUFNOzZCQUNyRzt5QkFDSjtxQkFDSixDQUNBLENBQUM7Z0JBQ04sQ0FBQyxFQUFFLElBQUksQ0FBQyxDQUFDO1lBQ2IsQ0FBQyxDQUFDO2lCQUNELEtBQUssQ0FBQyxDQUFDLEtBQVksRUFBRSxFQUFFLENBQUMsT0FBTyxDQUFDLEdBQUcsQ0FBQyxvQkFBb0IsS0FBSyxDQUFDLEtBQUssRUFBRSxDQUFDLENBQUMsQ0FBQztTQUNoRjtRQUFDLE9BQU8sS0FBSyxFQUFFO1lBQ1osT0FBTyxPQUFPLENBQUMsR0FBRyxDQUFDLEdBQUcsTUFBTSxDQUFDLElBQUksQ0FBQyxJQUFJLEVBQUUsb0JBQW9CLEtBQUssQ0FBQyxLQUFLLEVBQUUsQ0FBQyxDQUFDO1NBQzlFO1FBQUEsQ0FBQztJQUNOLENBQUM7SUFBQSxDQUFDO0NBQ0w7QUEzQ0QsOEJBMkNDO0FBQUEsQ0FBQyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IENvbW1hbmQgfSBmcm9tIFwiZGlzY29yZC1ha2Fpcm9cIjtcclxuaW1wb3J0IHsgTWVzc2FnZSB9IGZyb20gXCJkaXNjb3JkLmpzXCI7XHJcbmltcG9ydCBNYXRyaXhDbGllbnQgZnJvbSBcIi4uLy4uL2NsaWVudC9DbGllbnRcIjtcclxuXHJcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFBpbmdDb21tYW5kIGV4dGVuZHMgQ29tbWFuZCB7XHJcbiAgICBjb25zdHJ1Y3RvcigpIHtcclxuICAgICAgICBzdXBlcihcInBpbmdcIiwge1xyXG4gICAgICAgICAgICBjYXRlZ29yeTogXCJJbmZvcm1hdGlvblwiLFxyXG4gICAgICAgICAgICBkZXNjcmlwdGlvbjoge1xyXG4gICAgICAgICAgICAgICAgY29udGVudDogXCJDaGVjayB0aGUgbGF0ZW5jeSBvZiB0aGUgcGluZyB0byB0aGUgRGlzY29yZCBBUEkuXCIsXHJcbiAgICAgICAgICAgICAgICB1c2FnZTogXCJwaW5nXCIsXHJcbiAgICAgICAgICAgICAgICBleGFtcGxlczogW1wicGluZ1wiXVxyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfSk7XHJcbiAgICB9O1xyXG5cclxuICAgIHB1YmxpYyBhc3luYyBleGVjKG1lc3NhZ2U6IE1lc3NhZ2UpOiBQcm9taXNlPHZvaWQgfCBNZXNzYWdlPiB7XHJcbiAgICAgICAgY29uc3QgY2xpZW50OiBNYXRyaXhDbGllbnQgPSB0aGlzLmNsaWVudCBhcyBNYXRyaXhDbGllbnQ7XHJcblxyXG4gICAgICAgIHRyeSB7XHJcbiAgICAgICAgICAgIHJldHVybiBtZXNzYWdlLmNoYW5uZWwuc2VuZCh7XHJcbiAgICAgICAgICAgICAgICBlbWJlZHM6IFtcclxuICAgICAgICAgICAgICAgICAgICB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbG9yOiBjbGllbnQudXRpbC5kZWZhdWx0RW1iZWRDb2xvdXIsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGRlc2NyaXB0aW9uOiBgJHtjbGllbnQudXRpbC5lbW9qaXMubG9hZGluZ0Vtb2ppfSAqKlBpbmdpbmcuLi4qKmBcclxuICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICBdXHJcbiAgICAgICAgICAgIH0pXHJcbiAgICAgICAgICAgICAgICAudGhlbigobXNnOiBNZXNzYWdlKSA9PiB7XHJcbiAgICAgICAgICAgICAgICAgICAgc2V0VGltZW91dChmdW5jdGlvbiAoKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIG1zZy5kZWxldGUoKTtcclxuICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIG1lc3NhZ2UuY2hhbm5lbC5zZW5kKHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGVtYmVkczogW1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY29sb3I6IGNsaWVudC51dGlsLmRlZmF1bHRFbWJlZENvbG91cixcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZGVzY3JpcHRpb246IGAqKjpwaW5nX3Bvbmc6IFBvbmchIERpc2NvcmQgd2Vic29ja2V0IHBpbmcgaXM6KiogXFxgJHtjbGllbnQud3MucGluZy50b0ZpeGVkKDIpfW1zXFxgYFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIF1cclxuICAgICAgICAgICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICApO1xyXG4gICAgICAgICAgICAgICAgICAgIH0sIDMwMDApO1xyXG4gICAgICAgICAgICAgICAgfSlcclxuICAgICAgICAgICAgICAgIC5jYXRjaCgoZXJyb3I6IEVycm9yKSA9PiBjb25zb2xlLmxvZyhgWyBNYXRyaXhDbGllbnQgXSAke2Vycm9yLnN0YWNrfWApKTtcclxuICAgICAgICB9IGNhdGNoIChlcnJvcikge1xyXG4gICAgICAgICAgICByZXR1cm4gY29uc29sZS5sb2coYCR7Y2xpZW50LnV0aWwudGltZSgpfVsgTWF0cml4Q2xpZW50IF0gJHtlcnJvci5zdGFja31gKTtcclxuICAgICAgICB9O1xyXG4gICAgfTtcclxufTsiXX0=