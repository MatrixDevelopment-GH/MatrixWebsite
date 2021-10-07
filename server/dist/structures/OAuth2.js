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
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiT0F1dGgyLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vc3RydWN0dXJlcy9PQXV0aDIudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7QUFFQSw0REFBK0I7QUFPOUIsQ0FBQztBQUVGLE1BQXFCLE1BQU07SUFHdkIsWUFBbUIsTUFBb0I7UUFDbkMsSUFBSSxDQUFDLE1BQU0sR0FBRyxNQUFNLENBQUM7SUFDekIsQ0FBQztJQUFBLENBQUM7SUFFSyxLQUFLLENBQUMsa0JBQWtCLENBQUMsR0FBWTtRQUN4QyxJQUFJLENBQUMsR0FBRyxDQUFDLE9BQU8sQ0FBQyxLQUFLO1lBQUUsT0FBTyxJQUFJLENBQUM7UUFFcEMsTUFBTSxPQUFPLEdBQUcsTUFBTSxJQUFBLG9CQUFLLEVBQUMsbUNBQW1DLEVBQUU7WUFDN0QsT0FBTyxFQUFFO2dCQUNMLGFBQWEsRUFBRSxVQUFVLEdBQUcsQ0FBQyxPQUFPLENBQUMsS0FBSyxFQUFFO2FBQy9DO1NBQ0osQ0FBQyxDQUFDO1FBRUgsTUFBTSxJQUFJLEdBQVMsTUFBTSxPQUFPLENBQUMsSUFBSSxFQUFFLENBQUM7UUFDeEMsSUFBSSxDQUFDLElBQUksQ0FBQyxFQUFFO1lBQUUsT0FBTyxJQUFJLENBQUM7UUFFMUIsT0FBTyxJQUFJLENBQUM7SUFDaEIsQ0FBQztJQUFBLENBQUM7Q0FDTDtBQXJCRCx5QkFxQkM7QUFBQSxDQUFDIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgUmVxdWVzdCB9IGZyb20gXCJleHByZXNzXCI7XHJcbmltcG9ydCB7IFVzZXIgfSBmcm9tIFwiZGlzY29yZC5qc1wiO1xyXG5pbXBvcnQgZmV0Y2ggZnJvbSBcIm5vZGUtZmV0Y2hcIjtcclxuaW1wb3J0IE1hdHJpeENsaWVudCBmcm9tIFwiLi4vY2xpZW50L0NsaWVudFwiO1xyXG5cclxuZGVjbGFyZSBtb2R1bGUgXCJleHByZXNzLXNlc3Npb25cIiB7XHJcbiAgICBleHBvcnQgaW50ZXJmYWNlIFNlc3Npb25EYXRhIHtcclxuICAgICAgICB0b2tlbjogc3RyaW5nO1xyXG4gICAgfVxyXG59O1xyXG5cclxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgT0F1dGgyIHtcclxuICAgIHByb3RlY3RlZCBjbGllbnQ6IE1hdHJpeENsaWVudDtcclxuXHJcbiAgICBwdWJsaWMgY29uc3RydWN0b3IoY2xpZW50OiBNYXRyaXhDbGllbnQpIHtcclxuICAgICAgICB0aGlzLmNsaWVudCA9IGNsaWVudDtcclxuICAgIH07XHJcblxyXG4gICAgcHVibGljIGFzeW5jIHJlc29sdmVJbmZvcm1hdGlvbihyZXE6IFJlcXVlc3QpOiBQcm9taXNlIDxVc2VyIHwgbnVsbD4ge1xyXG4gICAgICAgIGlmICghcmVxLnNlc3Npb24udG9rZW4pIHJldHVybiBudWxsO1xyXG5cclxuICAgICAgICBjb25zdCB1c2VyUmVxID0gYXdhaXQgZmV0Y2goXCJodHRwczovL2Rpc2NvcmQuY29tL2FwaS91c2Vycy9AbWVcIiwge1xyXG4gICAgICAgICAgICBoZWFkZXJzOiB7XHJcbiAgICAgICAgICAgICAgICBBdXRob3JpemF0aW9uOiBgQmVhcmVyICR7cmVxLnNlc3Npb24udG9rZW59YCxcclxuICAgICAgICAgICAgfSxcclxuICAgICAgICB9KTtcclxuXHJcbiAgICAgICAgY29uc3QgdXNlcjogVXNlciA9IGF3YWl0IHVzZXJSZXEuanNvbigpO1xyXG4gICAgICAgIGlmICghdXNlci5pZCkgcmV0dXJuIG51bGw7XHJcblxyXG4gICAgICAgIHJldHVybiB1c2VyO1xyXG4gICAgfTtcclxufTsiXX0=