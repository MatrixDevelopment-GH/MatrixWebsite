"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const discord_akairo_1 = require("discord-akairo");
class UnhandledRejectionListener extends discord_akairo_1.Listener {
    constructor() {
        super("unhandledRejection", {
            category: "process",
            emitter: "process",
            event: "unhandledRejection"
        });
    }
    ;
    async exec(error) {
        const client = this.client;
        return console.log(`${client.util.time()} | [ Matrix Client ] ${error.stack}`);
    }
    ;
}
exports.default = UnhandledRejectionListener;
;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiVW5oYW5kbGVkUmVqZWN0aW9uLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vc3JjL2xpc3RlbmVycy9wcm9jZXNzL1VuaGFuZGxlZFJlamVjdGlvbi50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOztBQUFBLG1EQUEwQztBQUcxQyxNQUFxQiwwQkFBMkIsU0FBUSx5QkFBUTtJQUM1RDtRQUNJLEtBQUssQ0FBQyxvQkFBb0IsRUFBRTtZQUN4QixRQUFRLEVBQUUsU0FBUztZQUNuQixPQUFPLEVBQUUsU0FBUztZQUNsQixLQUFLLEVBQUUsb0JBQW9CO1NBQzlCLENBQUMsQ0FBQztJQUNQLENBQUM7SUFBQSxDQUFDO0lBRUssS0FBSyxDQUFDLElBQUksQ0FBQyxLQUFZO1FBQzFCLE1BQU0sTUFBTSxHQUFpQixJQUFJLENBQUMsTUFBc0IsQ0FBQztRQUN6RCxPQUFPLE9BQU8sQ0FBQyxHQUFHLENBQUMsR0FBRyxNQUFNLENBQUMsSUFBSSxDQUFDLElBQUksRUFBRSx3QkFBd0IsS0FBSyxDQUFDLEtBQUssRUFBRSxDQUFDLENBQUM7SUFDbkYsQ0FBQztJQUFBLENBQUM7Q0FDTDtBQWJELDZDQWFDO0FBQUEsQ0FBQyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IExpc3RlbmVyIH0gZnJvbSBcImRpc2NvcmQtYWthaXJvXCI7XHJcbmltcG9ydCBNYXRyaXhDbGllbnQgZnJvbSBcIi4uLy4uL2NsaWVudC9DbGllbnRcIjtcclxuXHJcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFVuaGFuZGxlZFJlamVjdGlvbkxpc3RlbmVyIGV4dGVuZHMgTGlzdGVuZXIge1xyXG4gICAgcHVibGljIGNvbnN0cnVjdG9yKCkge1xyXG4gICAgICAgIHN1cGVyKFwidW5oYW5kbGVkUmVqZWN0aW9uXCIsIHtcclxuICAgICAgICAgICAgY2F0ZWdvcnk6IFwicHJvY2Vzc1wiLFxyXG4gICAgICAgICAgICBlbWl0dGVyOiBcInByb2Nlc3NcIixcclxuICAgICAgICAgICAgZXZlbnQ6IFwidW5oYW5kbGVkUmVqZWN0aW9uXCJcclxuICAgICAgICB9KTtcclxuICAgIH07XHJcblxyXG4gICAgcHVibGljIGFzeW5jIGV4ZWMoZXJyb3I6IEVycm9yKTogUHJvbWlzZTx2b2lkPiB7XHJcbiAgICAgICAgY29uc3QgY2xpZW50OiBNYXRyaXhDbGllbnQgPSB0aGlzLmNsaWVudCBhcyBNYXRyaXhDbGllbnQ7XHJcbiAgICAgICAgcmV0dXJuIGNvbnNvbGUubG9nKGAke2NsaWVudC51dGlsLnRpbWUoKX0gfCBbIE1hdHJpeCBDbGllbnQgXSAke2Vycm9yLnN0YWNrfWApO1xyXG4gICAgfTtcclxufTsiXX0=