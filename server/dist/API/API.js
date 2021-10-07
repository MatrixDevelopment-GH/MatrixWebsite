"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const http_1 = require("http");
const cors_1 = __importDefault(require("cors"));
const OAuth2_1 = __importDefault(require("../structures/OAuth2"));
const MemberRouter_1 = __importDefault(require("./routers/MemberRouter"));
const OAuth2Router_1 = __importDefault(require("./routers/OAuth2Router"));
class API {
    constructor(client) {
        this.client = client;
        this.oauth = new OAuth2_1.default(this.client);
    }
    ;
    start() {
        this.server = (0, express_1.default)();
        this.server.use(express_1.default.json());
        this.server.use((0, cors_1.default)({
            credentials: true,
            origin: true
        }));
        new MemberRouter_1.default(this.server, this.client);
        new OAuth2Router_1.default(this.server, this.client, this.oauth);
        (0, http_1.createServer)(this.server).listen(8888, () => console.log(`${this.client.util.time()} | [ Matrix API ] Matrix website API member and OAuth2 routers are online and running.`));
    }
    ;
}
exports.default = API;
;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiQVBJLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vQVBJL0FQSS50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7OztBQUFBLHNEQUErQztBQUMvQywrQkFBb0M7QUFDcEMsZ0RBQXdCO0FBRXhCLGtFQUEwQztBQUUxQywwRUFBa0Q7QUFDbEQsMEVBQWtEO0FBRWxELE1BQXFCLEdBQUc7SUFLcEIsWUFBbUIsTUFBb0I7UUFDbkMsSUFBSSxDQUFDLE1BQU0sR0FBRyxNQUFNLENBQUM7UUFDckIsSUFBSSxDQUFDLEtBQUssR0FBRyxJQUFJLGdCQUFNLENBQUMsSUFBSSxDQUFDLE1BQU0sQ0FBQyxDQUFDO0lBQ3pDLENBQUM7SUFBQSxDQUFDO0lBRUssS0FBSztRQUNSLElBQUksQ0FBQyxNQUFNLEdBQUcsSUFBQSxpQkFBTyxHQUFFLENBQUM7UUFDeEIsSUFBSSxDQUFDLE1BQU0sQ0FBQyxHQUFHLENBQUMsaUJBQU8sQ0FBQyxJQUFJLEVBQUUsQ0FBQyxDQUFDO1FBQ2hDLElBQUksQ0FBQyxNQUFNLENBQUMsR0FBRyxDQUFDLElBQUEsY0FBSSxFQUFDO1lBQ2pCLFdBQVcsRUFBRSxJQUFJO1lBQ2pCLE1BQU0sRUFBRSxJQUFJO1NBQ2YsQ0FBQyxDQUFDLENBQUM7UUFFSixJQUFJLHNCQUFZLENBQUMsSUFBSSxDQUFDLE1BQU0sRUFBRSxJQUFJLENBQUMsTUFBTSxDQUFDLENBQUM7UUFDM0MsSUFBSSxzQkFBWSxDQUFDLElBQUksQ0FBQyxNQUFNLEVBQUUsSUFBSSxDQUFDLE1BQU0sRUFBRSxJQUFJLENBQUMsS0FBSyxDQUFDLENBQUM7UUFFdkQsSUFBQSxtQkFBWSxFQUFDLElBQUksQ0FBQyxNQUFNLENBQUMsQ0FBQyxNQUFNLENBQUMsSUFBSSxFQUFFLEdBQVMsRUFBRSxDQUFDLE9BQU8sQ0FBQyxHQUFHLENBQUMsR0FBRyxJQUFJLENBQUMsTUFBTSxDQUFDLElBQUksQ0FBQyxJQUFJLEVBQUUsd0ZBQXdGLENBQUMsQ0FBQyxDQUFDO0lBQ3hMLENBQUM7SUFBQSxDQUFDO0NBQ0w7QUF2QkQsc0JBdUJDO0FBQUEsQ0FBQyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBleHByZXNzLCB7IEFwcGxpY2F0aW9uIH0gZnJvbSBcImV4cHJlc3NcIjtcclxuaW1wb3J0IHsgY3JlYXRlU2VydmVyIH0gZnJvbSBcImh0dHBcIjtcclxuaW1wb3J0IGNvcnMgZnJvbSBcImNvcnNcIjtcclxuaW1wb3J0IE1hdHJpeENsaWVudCBmcm9tIFwiLi4vY2xpZW50L0NsaWVudFwiO1xyXG5pbXBvcnQgT0F1dGgyIGZyb20gXCIuLi9zdHJ1Y3R1cmVzL09BdXRoMlwiO1xyXG5cclxuaW1wb3J0IE1lbWJlclJvdXRlciBmcm9tIFwiLi9yb3V0ZXJzL01lbWJlclJvdXRlclwiO1xyXG5pbXBvcnQgT0F1dGgyUm91dGVyIGZyb20gXCIuL3JvdXRlcnMvT0F1dGgyUm91dGVyXCI7XHJcblxyXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBBUEkge1xyXG4gICAgcHJvdGVjdGVkIGNsaWVudDogTWF0cml4Q2xpZW50O1xyXG4gICAgcHJvdGVjdGVkIHNlcnZlcjogQXBwbGljYXRpb247XHJcbiAgICBwcm90ZWN0ZWQgb2F1dGg6IE9BdXRoMjtcclxuXHJcbiAgICBwdWJsaWMgY29uc3RydWN0b3IoY2xpZW50OiBNYXRyaXhDbGllbnQpIHtcclxuICAgICAgICB0aGlzLmNsaWVudCA9IGNsaWVudDtcclxuICAgICAgICB0aGlzLm9hdXRoID0gbmV3IE9BdXRoMih0aGlzLmNsaWVudCk7XHJcbiAgICB9O1xyXG5cclxuICAgIHB1YmxpYyBzdGFydCgpOiB2b2lkIHtcclxuICAgICAgICB0aGlzLnNlcnZlciA9IGV4cHJlc3MoKTtcclxuICAgICAgICB0aGlzLnNlcnZlci51c2UoZXhwcmVzcy5qc29uKCkpO1xyXG4gICAgICAgIHRoaXMuc2VydmVyLnVzZShjb3JzKHtcclxuICAgICAgICAgICAgY3JlZGVudGlhbHM6IHRydWUsXHJcbiAgICAgICAgICAgIG9yaWdpbjogdHJ1ZVxyXG4gICAgICAgIH0pKTtcclxuXHJcbiAgICAgICAgbmV3IE1lbWJlclJvdXRlcih0aGlzLnNlcnZlciwgdGhpcy5jbGllbnQpO1xyXG4gICAgICAgIG5ldyBPQXV0aDJSb3V0ZXIodGhpcy5zZXJ2ZXIsIHRoaXMuY2xpZW50LCB0aGlzLm9hdXRoKTtcclxuXHJcbiAgICAgICAgY3JlYXRlU2VydmVyKHRoaXMuc2VydmVyKS5saXN0ZW4oODg4OCwgKCk6IHZvaWQgPT4gY29uc29sZS5sb2coYCR7dGhpcy5jbGllbnQudXRpbC50aW1lKCl9IHwgWyBNYXRyaXggQVBJIF0gTWF0cml4IHdlYnNpdGUgQVBJIG1lbWJlciBhbmQgT0F1dGgyIHJvdXRlcnMgYXJlIG9ubGluZSBhbmQgcnVubmluZy5gKSk7XHJcbiAgICB9O1xyXG59OyJdfQ==