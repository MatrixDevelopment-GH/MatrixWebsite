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
                Authorization: `Bearer ${req.session.token}`,
            },
        });
        const user = await userReq.json();
        if (!user.id)
            return null;
        return user;
    }
    ;
}
exports.default = OAuth2;
;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiT0F1dGgyLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vc3JjL3N0cnVjdHVyZXMvT0F1dGgyLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7O0FBRUEsNERBQStCO0FBTzlCLENBQUM7QUFFRixNQUFxQixNQUFNO0lBR3ZCLFlBQW1CLE1BQW9CO1FBQ25DLElBQUksQ0FBQyxNQUFNLEdBQUcsTUFBTSxDQUFDO0lBQ3pCLENBQUM7SUFBQSxDQUFDO0lBRUssS0FBSyxDQUFDLGtCQUFrQixDQUFDLEdBQVk7UUFDeEMsSUFBSSxDQUFDLEdBQUcsQ0FBQyxPQUFPLENBQUMsS0FBSztZQUFFLE9BQU8sSUFBSSxDQUFDO1FBRXBDLE1BQU0sT0FBTyxHQUFHLE1BQU0sSUFBQSxvQkFBSyxFQUFDLG1DQUFtQyxFQUFFO1lBQzdELE9BQU8sRUFBRTtnQkFDTCxhQUFhLEVBQUUsVUFBVSxHQUFHLENBQUMsT0FBTyxDQUFDLEtBQUssRUFBRTthQUMvQztTQUNKLENBQUMsQ0FBQztRQUVILE1BQU0sSUFBSSxHQUFTLE1BQU0sT0FBTyxDQUFDLElBQUksRUFBRSxDQUFDO1FBQ3hDLElBQUksQ0FBQyxJQUFJLENBQUMsRUFBRTtZQUFFLE9BQU8sSUFBSSxDQUFDO1FBRTFCLE9BQU8sSUFBSSxDQUFDO0lBQ2hCLENBQUM7SUFBQSxDQUFDO0NBQ0w7QUFyQkQseUJBcUJDO0FBQUEsQ0FBQyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IFJlcXVlc3QgfSBmcm9tIFwiZXhwcmVzc1wiO1xyXG5pbXBvcnQgeyBVc2VyIH0gZnJvbSBcImRpc2NvcmQuanNcIjtcclxuaW1wb3J0IGZldGNoIGZyb20gXCJub2RlLWZldGNoXCI7XHJcbmltcG9ydCBNYXRyaXhDbGllbnQgZnJvbSBcIi4uL2NsaWVudC9DbGllbnRcIjtcclxuXHJcbmRlY2xhcmUgbW9kdWxlIFwiZXhwcmVzcy1zZXNzaW9uXCIge1xyXG4gICAgZXhwb3J0IGludGVyZmFjZSBTZXNzaW9uRGF0YSB7XHJcbiAgICAgICAgdG9rZW46IHN0cmluZztcclxuICAgIH1cclxufTtcclxuXHJcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIE9BdXRoMiB7XHJcbiAgICBwcm90ZWN0ZWQgY2xpZW50OiBNYXRyaXhDbGllbnQ7XHJcblxyXG4gICAgcHVibGljIGNvbnN0cnVjdG9yKGNsaWVudDogTWF0cml4Q2xpZW50KSB7XHJcbiAgICAgICAgdGhpcy5jbGllbnQgPSBjbGllbnQ7XHJcbiAgICB9O1xyXG5cclxuICAgIHB1YmxpYyBhc3luYyByZXNvbHZlSW5mb3JtYXRpb24ocmVxOiBSZXF1ZXN0KTogUHJvbWlzZSA8VXNlciB8IG51bGw+IHtcclxuICAgICAgICBpZiAoIXJlcS5zZXNzaW9uLnRva2VuKSByZXR1cm4gbnVsbDtcclxuXHJcbiAgICAgICAgY29uc3QgdXNlclJlcSA9IGF3YWl0IGZldGNoKFwiaHR0cHM6Ly9kaXNjb3JkLmNvbS9hcGkvdXNlcnMvQG1lXCIsIHtcclxuICAgICAgICAgICAgaGVhZGVyczoge1xyXG4gICAgICAgICAgICAgICAgQXV0aG9yaXphdGlvbjogYEJlYXJlciAke3JlcS5zZXNzaW9uLnRva2VufWAsXHJcbiAgICAgICAgICAgIH0sXHJcbiAgICAgICAgfSk7XHJcblxyXG4gICAgICAgIGNvbnN0IHVzZXI6IFVzZXIgPSBhd2FpdCB1c2VyUmVxLmpzb24oKTtcclxuICAgICAgICBpZiAoIXVzZXIuaWQpIHJldHVybiBudWxsO1xyXG5cclxuICAgICAgICByZXR1cm4gdXNlcjtcclxuICAgIH07XHJcbn07Il19