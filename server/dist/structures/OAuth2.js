"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_fetch_1 = __importDefault(require("node-fetch"));
;
class OAuth2 {
    constructor(client) {
        this.client = client;
    }
    ;
    async resolveInformation(req) {
        if (!req.session.token)
            return null;
        const userReq = await (0, node_fetch_1.default)("https://discord.com/api/users/@me", {
            headers: {
                "Authorization": `Bearer ${req.session.token}`
            }
        });
        const user = await userReq.json();
        if (!user.id)
            return null;
        const guild = this.client.guilds.cache.get("755687537753718815"); // Matrix Development server 
        if (!guild)
            return {
                user: user
            };
        const member = await guild.members.fetch(user.id);
        if (!member)
            return {
                user: user
            };
        return {
            user: member
        };
    }
    ;
}
exports.default = OAuth2;
;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiT0F1dGgyLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vc3JjL3N0cnVjdHVyZXMvT0F1dGgyLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7O0FBR0EsNERBQStCO0FBTzlCLENBQUM7QUFFRixNQUFxQixNQUFNO0lBR3ZCLFlBQW1CLE1BQW9CO1FBQ25DLElBQUksQ0FBQyxNQUFNLEdBQUcsTUFBTSxDQUFDO0lBQ3pCLENBQUM7SUFBQSxDQUFDO0lBRUssS0FBSyxDQUFDLGtCQUFrQixDQUFDLEdBQVk7UUFDeEMsSUFBSSxDQUFDLEdBQUcsQ0FBQyxPQUFPLENBQUMsS0FBSztZQUFFLE9BQU8sSUFBSSxDQUFDO1FBRXBDLE1BQU0sT0FBTyxHQUFHLE1BQU0sSUFBQSxvQkFBSyxFQUFDLG1DQUFtQyxFQUFFO1lBQzdELE9BQU8sRUFBRTtnQkFDTCxlQUFlLEVBQUUsVUFBVSxHQUFHLENBQUMsT0FBTyxDQUFDLEtBQUssRUFBRTthQUNqRDtTQUNKLENBQUMsQ0FBQztRQUVILE1BQU0sSUFBSSxHQUFTLE1BQU0sT0FBTyxDQUFDLElBQUksRUFBRSxDQUFDO1FBQ3hDLElBQUksQ0FBQyxJQUFJLENBQUMsRUFBRTtZQUFFLE9BQU8sSUFBSSxDQUFDO1FBRTFCLE1BQU0sS0FBSyxHQUFVLElBQUksQ0FBQyxNQUFNLENBQUMsTUFBTSxDQUFDLEtBQUssQ0FBQyxHQUFHLENBQUMsb0JBQW9CLENBQUMsQ0FBQyxDQUFDLDZCQUE2QjtRQUN0RyxJQUFJLENBQUMsS0FBSztZQUFFLE9BQU87Z0JBQ2YsSUFBSSxFQUFFLElBQUk7YUFDYixDQUFDO1FBRUYsTUFBTSxNQUFNLEdBQWdCLE1BQU0sS0FBSyxDQUFDLE9BQU8sQ0FBQyxLQUFLLENBQUMsSUFBSSxDQUFDLEVBQUUsQ0FBQyxDQUFDO1FBQy9ELElBQUksQ0FBQyxNQUFNO1lBQUUsT0FBTztnQkFDaEIsSUFBSSxFQUFFLElBQUk7YUFDYixDQUFDO1FBRUYsT0FBTztZQUNILElBQUksRUFBRSxNQUFNO1NBQ2YsQ0FBQztJQUNOLENBQUM7SUFBQSxDQUFDO0NBQ0w7QUFqQ0QseUJBaUNDO0FBQUEsQ0FBQyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IEFQSVVzZXIsIEFQSU1lbWJlciB9IGZyb20gXCIuL0ludGVyZmFjZXNcIjtcclxuaW1wb3J0IHsgR3VpbGQsIEd1aWxkTWVtYmVyLCBVc2VyIH0gZnJvbSBcImRpc2NvcmQuanNcIjtcclxuaW1wb3J0IHsgUmVxdWVzdCB9IGZyb20gXCJleHByZXNzXCI7XHJcbmltcG9ydCBmZXRjaCBmcm9tIFwibm9kZS1mZXRjaFwiO1xyXG5pbXBvcnQgTWF0cml4Q2xpZW50IGZyb20gXCIuLi9jbGllbnQvQ2xpZW50XCI7XHJcblxyXG5kZWNsYXJlIG1vZHVsZSBcImV4cHJlc3Mtc2Vzc2lvblwiIHtcclxuICAgIGV4cG9ydCBpbnRlcmZhY2UgU2Vzc2lvbkRhdGEge1xyXG4gICAgICAgIHRva2VuOiBzdHJpbmc7XHJcbiAgICB9XHJcbn07XHJcblxyXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBPQXV0aDIge1xyXG4gICAgcHJvdGVjdGVkIGNsaWVudDogTWF0cml4Q2xpZW50O1xyXG5cclxuICAgIHB1YmxpYyBjb25zdHJ1Y3RvcihjbGllbnQ6IE1hdHJpeENsaWVudCkge1xyXG4gICAgICAgIHRoaXMuY2xpZW50ID0gY2xpZW50O1xyXG4gICAgfTtcclxuXHJcbiAgICBwdWJsaWMgYXN5bmMgcmVzb2x2ZUluZm9ybWF0aW9uKHJlcTogUmVxdWVzdCk6IFByb21pc2UgPEFQSVVzZXIgfCBBUElNZW1iZXIgfCBudWxsPiB7XHJcbiAgICAgICAgaWYgKCFyZXEuc2Vzc2lvbi50b2tlbikgcmV0dXJuIG51bGw7XHJcblxyXG4gICAgICAgIGNvbnN0IHVzZXJSZXEgPSBhd2FpdCBmZXRjaChcImh0dHBzOi8vZGlzY29yZC5jb20vYXBpL3VzZXJzL0BtZVwiLCB7IFxyXG4gICAgICAgICAgICBoZWFkZXJzOiB7XHJcbiAgICAgICAgICAgICAgICBcIkF1dGhvcml6YXRpb25cIjogYEJlYXJlciAke3JlcS5zZXNzaW9uLnRva2VufWBcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH0pO1xyXG5cclxuICAgICAgICBjb25zdCB1c2VyOiBVc2VyID0gYXdhaXQgdXNlclJlcS5qc29uKCk7IFxyXG4gICAgICAgIGlmICghdXNlci5pZCkgcmV0dXJuIG51bGw7XHJcblxyXG4gICAgICAgIGNvbnN0IGd1aWxkOiBHdWlsZCA9IHRoaXMuY2xpZW50Lmd1aWxkcy5jYWNoZS5nZXQoXCI3NTU2ODc1Mzc3NTM3MTg4MTVcIik7IC8vIE1hdHJpeCBEZXZlbG9wbWVudCBzZXJ2ZXIgXHJcbiAgICAgICAgaWYgKCFndWlsZCkgcmV0dXJuIHtcclxuICAgICAgICAgICAgdXNlcjogdXNlclxyXG4gICAgICAgIH07XHJcblxyXG4gICAgICAgIGNvbnN0IG1lbWJlcjogR3VpbGRNZW1iZXIgPSBhd2FpdCBndWlsZC5tZW1iZXJzLmZldGNoKHVzZXIuaWQpO1xyXG4gICAgICAgIGlmICghbWVtYmVyKSByZXR1cm4ge1xyXG4gICAgICAgICAgICB1c2VyOiB1c2VyXHJcbiAgICAgICAgfTtcclxuXHJcbiAgICAgICAgcmV0dXJuIHtcclxuICAgICAgICAgICAgdXNlcjogbWVtYmVyXHJcbiAgICAgICAgfTtcclxuICAgIH07XHJcbn07Il19