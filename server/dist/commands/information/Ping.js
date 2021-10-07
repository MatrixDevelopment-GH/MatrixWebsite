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
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiUGluZy5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL3NyYy9jb21tYW5kcy9pbmZvcm1hdGlvbi9QaW5nLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7O0FBQUEsbURBQXlDO0FBSXpDLE1BQXFCLFdBQVksU0FBUSx3QkFBTztJQUM1QztRQUNJLEtBQUssQ0FBQyxNQUFNLEVBQUU7WUFDVixRQUFRLEVBQUUsYUFBYTtZQUN2QixXQUFXLEVBQUU7Z0JBQ1QsT0FBTyxFQUFFLG1EQUFtRDtnQkFDNUQsS0FBSyxFQUFFLE1BQU07Z0JBQ2IsUUFBUSxFQUFFLENBQUMsTUFBTSxDQUFDO2FBQ3JCO1NBQ0osQ0FBQyxDQUFDO0lBQ1AsQ0FBQztJQUFBLENBQUM7SUFFSyxLQUFLLENBQUMsSUFBSSxDQUFDLE9BQWdCO1FBQzlCLE1BQU0sTUFBTSxHQUFpQixJQUFJLENBQUMsTUFBc0IsQ0FBQztRQUV6RCxJQUFJO1lBQ0EsT0FBTyxPQUFPLENBQUMsT0FBTyxDQUFDLElBQUksQ0FBQztnQkFDeEIsTUFBTSxFQUFFO29CQUNKO3dCQUNJLEtBQUssRUFBRSxNQUFNLENBQUMsSUFBSSxDQUFDLGtCQUFrQjt3QkFDckMsV0FBVyxFQUFFLEdBQUcsTUFBTSxDQUFDLElBQUksQ0FBQyxNQUFNLENBQUMsWUFBWSxpQkFBaUI7cUJBQ25FO2lCQUNKO2FBQ0osQ0FBQztpQkFDRyxJQUFJLENBQUMsQ0FBQyxHQUFZLEVBQUUsRUFBRTtnQkFDbkIsVUFBVSxDQUFDO29CQUNQLEdBQUcsQ0FBQyxNQUFNLEVBQUUsQ0FBQztvQkFDYixPQUFPLE9BQU8sQ0FBQyxPQUFPLENBQUMsSUFBSSxDQUFDO3dCQUN4QixNQUFNLEVBQUU7NEJBQ0o7Z0NBQ0ksS0FBSyxFQUFFLE1BQU0sQ0FBQyxJQUFJLENBQUMsa0JBQWtCO2dDQUNyQyxXQUFXLEVBQUUsc0RBQXNELE1BQU0sQ0FBQyxFQUFFLENBQUMsSUFBSSxDQUFDLE9BQU8sQ0FBQyxDQUFDLENBQUMsTUFBTTs2QkFDckc7eUJBQ0o7cUJBQ0osQ0FDQSxDQUFDO2dCQUNOLENBQUMsRUFBRSxJQUFJLENBQUMsQ0FBQztZQUNiLENBQUMsQ0FBQztpQkFDRCxLQUFLLENBQUMsQ0FBQyxLQUFZLEVBQUUsRUFBRSxDQUFDLE9BQU8sQ0FBQyxHQUFHLENBQUMsb0JBQW9CLEtBQUssQ0FBQyxLQUFLLEVBQUUsQ0FBQyxDQUFDLENBQUM7U0FDaEY7UUFBQyxPQUFPLEtBQUssRUFBRTtZQUNaLE9BQU8sT0FBTyxDQUFDLEdBQUcsQ0FBQyxHQUFHLE1BQU0sQ0FBQyxJQUFJLENBQUMsSUFBSSxFQUFFLG9CQUFvQixLQUFLLENBQUMsS0FBSyxFQUFFLENBQUMsQ0FBQztTQUM5RTtRQUFBLENBQUM7SUFDTixDQUFDO0lBQUEsQ0FBQztDQUNMO0FBM0NELDhCQTJDQztBQUFBLENBQUMiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBDb21tYW5kIH0gZnJvbSBcImRpc2NvcmQtYWthaXJvXCI7XHJcbmltcG9ydCB7IE1lc3NhZ2UgfSBmcm9tIFwiZGlzY29yZC5qc1wiO1xyXG5pbXBvcnQgTWF0cml4Q2xpZW50IGZyb20gXCIuLi8uLi9jbGllbnQvQ2xpZW50XCI7XHJcblxyXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBQaW5nQ29tbWFuZCBleHRlbmRzIENvbW1hbmQge1xyXG4gICAgY29uc3RydWN0b3IoKSB7XHJcbiAgICAgICAgc3VwZXIoXCJwaW5nXCIsIHtcclxuICAgICAgICAgICAgY2F0ZWdvcnk6IFwiSW5mb3JtYXRpb25cIixcclxuICAgICAgICAgICAgZGVzY3JpcHRpb246IHtcclxuICAgICAgICAgICAgICAgIGNvbnRlbnQ6IFwiQ2hlY2sgdGhlIGxhdGVuY3kgb2YgdGhlIHBpbmcgdG8gdGhlIERpc2NvcmQgQVBJLlwiLFxyXG4gICAgICAgICAgICAgICAgdXNhZ2U6IFwicGluZ1wiLFxyXG4gICAgICAgICAgICAgICAgZXhhbXBsZXM6IFtcInBpbmdcIl1cclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH0pO1xyXG4gICAgfTtcclxuXHJcbiAgICBwdWJsaWMgYXN5bmMgZXhlYyhtZXNzYWdlOiBNZXNzYWdlKTogUHJvbWlzZTx2b2lkIHwgTWVzc2FnZT4ge1xyXG4gICAgICAgIGNvbnN0IGNsaWVudDogTWF0cml4Q2xpZW50ID0gdGhpcy5jbGllbnQgYXMgTWF0cml4Q2xpZW50O1xyXG5cclxuICAgICAgICB0cnkge1xyXG4gICAgICAgICAgICByZXR1cm4gbWVzc2FnZS5jaGFubmVsLnNlbmQoe1xyXG4gICAgICAgICAgICAgICAgZW1iZWRzOiBbXHJcbiAgICAgICAgICAgICAgICAgICAge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICBjb2xvcjogY2xpZW50LnV0aWwuZGVmYXVsdEVtYmVkQ29sb3VyLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICBkZXNjcmlwdGlvbjogYCR7Y2xpZW50LnV0aWwuZW1vamlzLmxvYWRpbmdFbW9qaX0gKipQaW5naW5nLi4uKipgXHJcbiAgICAgICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgXVxyXG4gICAgICAgICAgICB9KVxyXG4gICAgICAgICAgICAgICAgLnRoZW4oKG1zZzogTWVzc2FnZSkgPT4ge1xyXG4gICAgICAgICAgICAgICAgICAgIHNldFRpbWVvdXQoZnVuY3Rpb24gKCkge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICBtc2cuZGVsZXRlKCk7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiBtZXNzYWdlLmNoYW5uZWwuc2VuZCh7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBlbWJlZHM6IFtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNvbG9yOiBjbGllbnQudXRpbC5kZWZhdWx0RW1iZWRDb2xvdXIsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGRlc2NyaXB0aW9uOiBgKio6cGluZ19wb25nOiBQb25nISBEaXNjb3JkIHdlYnNvY2tldCBwaW5nIGlzOioqIFxcYCR7Y2xpZW50LndzLnBpbmcudG9GaXhlZCgyKX1tc1xcYGBcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBdXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgICAgICAgICAgKTtcclxuICAgICAgICAgICAgICAgICAgICB9LCAzMDAwKTtcclxuICAgICAgICAgICAgICAgIH0pXHJcbiAgICAgICAgICAgICAgICAuY2F0Y2goKGVycm9yOiBFcnJvcikgPT4gY29uc29sZS5sb2coYFsgTWF0cml4Q2xpZW50IF0gJHtlcnJvci5zdGFja31gKSk7XHJcbiAgICAgICAgfSBjYXRjaCAoZXJyb3IpIHtcclxuICAgICAgICAgICAgcmV0dXJuIGNvbnNvbGUubG9nKGAke2NsaWVudC51dGlsLnRpbWUoKX1bIE1hdHJpeENsaWVudCBdICR7ZXJyb3Iuc3RhY2t9YCk7XHJcbiAgICAgICAgfTtcclxuICAgIH07XHJcbn07Il19
