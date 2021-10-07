"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const discord_akairo_1 = require("discord-akairo");
class CommandBlockedListener extends discord_akairo_1.Listener {
    constructor() {
        super("commandBlocked", {
            emitter: "commandHandler",
            event: "commandBlocked",
            category: "commandHandler"
        });
    }
    ;
    async exec(message, command, reason) {
        const client = this.client;
        if (reason === "ownerOnly") {
            return message.channel.send({
                embeds: [
                    {
                        color: client.util.defaultEmbedColour,
                        author: {
                            name: "This command is reserved for legends only.",
                            iconURL: message.author.displayAvatarURL({ dynamic: true })
                        },
                        description: `Hey ${message.author}, unfortunately you do not have permission to use this command. This is reserved for only the owners and developers of ${this.client.user.username}. If you think this is a mistake you can get this sorted out with staff. Good luck, soldier.`
                    }
                ]
            });
        }
        ;
    }
    ;
}
exports.default = CommandBlockedListener;
;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiQ29tbWFuZEJsb2NrZWQuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9zcmMvbGlzdGVuZXJzL2NvbW1hbmRIYW5kbGVyL0NvbW1hbmRCbG9ja2VkLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7O0FBQUEsbURBQW1EO0FBSW5ELE1BQXFCLHNCQUF1QixTQUFRLHlCQUFRO0lBQ3hEO1FBQ0ksS0FBSyxDQUFDLGdCQUFnQixFQUFFO1lBQ3BCLE9BQU8sRUFBRSxnQkFBZ0I7WUFDekIsS0FBSyxFQUFFLGdCQUFnQjtZQUN2QixRQUFRLEVBQUUsZ0JBQWdCO1NBQzdCLENBQUMsQ0FBQztJQUNQLENBQUM7SUFBQSxDQUFDO0lBRUssS0FBSyxDQUFDLElBQUksQ0FBQyxPQUFnQixFQUFFLE9BQWdCLEVBQUUsTUFBYztRQUNoRSxNQUFNLE1BQU0sR0FBaUIsSUFBSSxDQUFDLE1BQXNCLENBQUM7UUFFekQsSUFBSSxNQUFNLEtBQUssV0FBVyxFQUFFO1lBQ3hCLE9BQU8sT0FBTyxDQUFDLE9BQU8sQ0FBQyxJQUFJLENBQUM7Z0JBQ3hCLE1BQU0sRUFBRTtvQkFDSjt3QkFDSSxLQUFLLEVBQUUsTUFBTSxDQUFDLElBQUksQ0FBQyxrQkFBa0I7d0JBQ3JDLE1BQU0sRUFBRTs0QkFDSixJQUFJLEVBQUUsNENBQTRDOzRCQUNsRCxPQUFPLEVBQUUsT0FBTyxDQUFDLE1BQU0sQ0FBQyxnQkFBZ0IsQ0FBQyxFQUFFLE9BQU8sRUFBRSxJQUFJLEVBQUUsQ0FBQzt5QkFDOUQ7d0JBQ0QsV0FBVyxFQUFFLE9BQU8sT0FBTyxDQUFDLE1BQU0sMEhBQTBILElBQUksQ0FBQyxNQUFNLENBQUMsSUFBSSxDQUFDLFFBQVEsOEZBQThGO3FCQUN0UjtpQkFDSjthQUNKLENBQUMsQ0FBQztTQUNOO1FBQUEsQ0FBQztJQUNOLENBQUM7SUFBQSxDQUFDO0NBQ0w7QUEzQkQseUNBMkJDO0FBQUEsQ0FBQyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IENvbW1hbmQsIExpc3RlbmVyIH0gZnJvbSBcImRpc2NvcmQtYWthaXJvXCI7XHJcbmltcG9ydCB7IE1lc3NhZ2UsIE1lc3NhZ2VFbWJlZCB9IGZyb20gXCJkaXNjb3JkLmpzXCI7XHJcbmltcG9ydCBNYXRyaXhDbGllbnQgZnJvbSBcIi4uLy4uL2NsaWVudC9DbGllbnRcIjtcclxuXHJcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIENvbW1hbmRCbG9ja2VkTGlzdGVuZXIgZXh0ZW5kcyBMaXN0ZW5lciB7XHJcbiAgICBwdWJsaWMgY29uc3RydWN0b3IoKSB7XHJcbiAgICAgICAgc3VwZXIoXCJjb21tYW5kQmxvY2tlZFwiLCB7XHJcbiAgICAgICAgICAgIGVtaXR0ZXI6IFwiY29tbWFuZEhhbmRsZXJcIixcclxuICAgICAgICAgICAgZXZlbnQ6IFwiY29tbWFuZEJsb2NrZWRcIixcclxuICAgICAgICAgICAgY2F0ZWdvcnk6IFwiY29tbWFuZEhhbmRsZXJcIlxyXG4gICAgICAgIH0pO1xyXG4gICAgfTtcclxuXHJcbiAgICBwdWJsaWMgYXN5bmMgZXhlYyhtZXNzYWdlOiBNZXNzYWdlLCBjb21tYW5kOiBDb21tYW5kLCByZWFzb246IHN0cmluZyk6IFByb21pc2U8TWVzc2FnZT4ge1xyXG4gICAgICAgIGNvbnN0IGNsaWVudDogTWF0cml4Q2xpZW50ID0gdGhpcy5jbGllbnQgYXMgTWF0cml4Q2xpZW50O1xyXG5cclxuICAgICAgICBpZiAocmVhc29uID09PSBcIm93bmVyT25seVwiKSB7XHJcbiAgICAgICAgICAgIHJldHVybiBtZXNzYWdlLmNoYW5uZWwuc2VuZCh7XHJcbiAgICAgICAgICAgICAgICBlbWJlZHM6IFtcclxuICAgICAgICAgICAgICAgICAgICB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbG9yOiBjbGllbnQudXRpbC5kZWZhdWx0RW1iZWRDb2xvdXIsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGF1dGhvcjoge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgbmFtZTogXCJUaGlzIGNvbW1hbmQgaXMgcmVzZXJ2ZWQgZm9yIGxlZ2VuZHMgb25seS5cIixcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGljb25VUkw6IG1lc3NhZ2UuYXV0aG9yLmRpc3BsYXlBdmF0YXJVUkwoeyBkeW5hbWljOiB0cnVlIH0pXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIH0sXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGRlc2NyaXB0aW9uOiBgSGV5ICR7bWVzc2FnZS5hdXRob3J9LCB1bmZvcnR1bmF0ZWx5IHlvdSBkbyBub3QgaGF2ZSBwZXJtaXNzaW9uIHRvIHVzZSB0aGlzIGNvbW1hbmQuIFRoaXMgaXMgcmVzZXJ2ZWQgZm9yIG9ubHkgdGhlIG93bmVycyBhbmQgZGV2ZWxvcGVycyBvZiAke3RoaXMuY2xpZW50LnVzZXIudXNlcm5hbWV9LiBJZiB5b3UgdGhpbmsgdGhpcyBpcyBhIG1pc3Rha2UgeW91IGNhbiBnZXQgdGhpcyBzb3J0ZWQgb3V0IHdpdGggc3RhZmYuIEdvb2QgbHVjaywgc29sZGllci5gXHJcbiAgICAgICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgXVxyXG4gICAgICAgICAgICB9KTtcclxuICAgICAgICB9O1xyXG4gICAgfTtcclxufTsiXX0=