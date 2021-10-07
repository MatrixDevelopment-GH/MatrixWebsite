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
        return {
            user: user
        };
    }
    ;
}
exports.default = OAuth2;
;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiT0F1dGgyLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vc3JjL3N0cnVjdHVyZXMvT0F1dGgyLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7O0FBRUEsNERBQStCO0FBTzlCLENBQUM7QUFFRixNQUFxQixNQUFNO0lBR3ZCLFlBQW1CLE1BQW9CO1FBQ25DLElBQUksQ0FBQyxNQUFNLEdBQUcsTUFBTSxDQUFDO0lBQ3pCLENBQUM7SUFBQSxDQUFDO0lBRUssS0FBSyxDQUFDLGtCQUFrQixDQUFDLEdBQVk7UUFDeEMsSUFBSSxDQUFDLEdBQUcsQ0FBQyxPQUFPLENBQUMsS0FBSztZQUFFLE9BQU8sSUFBSSxDQUFDO1FBRXBDLE1BQU0sT0FBTyxHQUFHLE1BQU0sSUFBQSxvQkFBSyxFQUFDLG1DQUFtQyxFQUFFO1lBQzdELE9BQU8sRUFBRTtnQkFDTCxlQUFlLEVBQUUsVUFBVSxHQUFHLENBQUMsT0FBTyxDQUFDLEtBQUssRUFBRTthQUNqRDtTQUNKLENBQUMsQ0FBQztRQUVILE1BQU0sSUFBSSxHQUFHLE1BQU0sT0FBTyxDQUFDLElBQUksRUFBRSxDQUFDO1FBQ2xDLElBQUksQ0FBQyxJQUFJLENBQUMsRUFBRTtZQUFFLE9BQU8sSUFBSSxDQUFDO1FBRTFCLE9BQU87WUFDSCxJQUFJLEVBQUUsSUFBSTtTQUNiLENBQUM7SUFDTixDQUFDO0lBQUEsQ0FBQztDQUNMO0FBdkJELHlCQXVCQztBQUFBLENBQUMiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBBUElVc2VyIH0gZnJvbSBcIi4vSW50ZXJmYWNlc1wiO1xyXG5pbXBvcnQgeyBSZXF1ZXN0IH0gZnJvbSBcImV4cHJlc3NcIjtcclxuaW1wb3J0IGZldGNoIGZyb20gXCJub2RlLWZldGNoXCI7XHJcbmltcG9ydCBNYXRyaXhDbGllbnQgZnJvbSBcIi4uL2NsaWVudC9DbGllbnRcIjtcclxuXHJcbmRlY2xhcmUgbW9kdWxlIFwiZXhwcmVzcy1zZXNzaW9uXCIge1xyXG4gICAgZXhwb3J0IGludGVyZmFjZSBTZXNzaW9uRGF0YSB7XHJcbiAgICAgICAgdG9rZW46IHN0cmluZztcclxuICAgIH1cclxufTtcclxuXHJcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIE9BdXRoMiB7XHJcbiAgICBwcm90ZWN0ZWQgY2xpZW50OiBNYXRyaXhDbGllbnQ7XHJcblxyXG4gICAgcHVibGljIGNvbnN0cnVjdG9yKGNsaWVudDogTWF0cml4Q2xpZW50KSB7XHJcbiAgICAgICAgdGhpcy5jbGllbnQgPSBjbGllbnQ7XHJcbiAgICB9O1xyXG5cclxuICAgIHB1YmxpYyBhc3luYyByZXNvbHZlSW5mb3JtYXRpb24ocmVxOiBSZXF1ZXN0KTogUHJvbWlzZSA8QVBJVXNlciB8IG51bGw+IHtcclxuICAgICAgICBpZiAoIXJlcS5zZXNzaW9uLnRva2VuKSByZXR1cm4gbnVsbDtcclxuXHJcbiAgICAgICAgY29uc3QgdXNlclJlcSA9IGF3YWl0IGZldGNoKFwiaHR0cHM6Ly9kaXNjb3JkLmNvbS9hcGkvdXNlcnMvQG1lXCIsIHsgXHJcbiAgICAgICAgICAgIGhlYWRlcnM6IHtcclxuICAgICAgICAgICAgICAgIFwiQXV0aG9yaXphdGlvblwiOiBgQmVhcmVyICR7cmVxLnNlc3Npb24udG9rZW59YFxyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfSk7XHJcblxyXG4gICAgICAgIGNvbnN0IHVzZXIgPSBhd2FpdCB1c2VyUmVxLmpzb24oKTsgXHJcbiAgICAgICAgaWYgKCF1c2VyLmlkKSByZXR1cm4gbnVsbDtcclxuXHJcbiAgICAgICAgcmV0dXJuIHtcclxuICAgICAgICAgICAgdXNlcjogdXNlclxyXG4gICAgICAgIH07XHJcbiAgICB9O1xyXG59OyJdfQ==