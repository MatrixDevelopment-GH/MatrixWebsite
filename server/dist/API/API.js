"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const http_1 = require("http");
const cors_1 = __importDefault(require("cors"));
const OAuth2_1 = __importDefault(require("../structures/OAuth2"));
const InviteRouter_1 = __importDefault(require("./routers/InviteRouter"));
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
        new InviteRouter_1.default(this.server, this.client);
        new MemberRouter_1.default(this.server, this.client);
        new OAuth2Router_1.default(this.server, this.client, this.oauth);
        (0, http_1.createServer)(this.server).listen(8080, () => console.log(`${this.client.util.time()} | [ Matrix API ] Matrix website API member and OAuth2 routers are online and running.`));
    }
    ;
}
exports.default = API;
;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiQVBJLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vc3JjL0FQSS9BUEkudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7QUFBQSxzREFBK0M7QUFDL0MsK0JBQW9DO0FBQ3BDLGdEQUF3QjtBQUV4QixrRUFBMEM7QUFFMUMsMEVBQWtEO0FBQ2xELDBFQUFrRDtBQUNsRCwwRUFBa0Q7QUFFbEQsTUFBcUIsR0FBRztJQUtwQixZQUFtQixNQUFvQjtRQUNuQyxJQUFJLENBQUMsTUFBTSxHQUFHLE1BQU0sQ0FBQztRQUNyQixJQUFJLENBQUMsS0FBSyxHQUFHLElBQUksZ0JBQU0sQ0FBQyxJQUFJLENBQUMsTUFBTSxDQUFDLENBQUM7SUFDekMsQ0FBQztJQUFBLENBQUM7SUFFSyxLQUFLO1FBQ1IsSUFBSSxDQUFDLE1BQU0sR0FBRyxJQUFBLGlCQUFPLEdBQUUsQ0FBQztRQUN4QixJQUFJLENBQUMsTUFBTSxDQUFDLEdBQUcsQ0FBQyxpQkFBTyxDQUFDLElBQUksRUFBRSxDQUFDLENBQUM7UUFDaEMsSUFBSSxDQUFDLE1BQU0sQ0FBQyxHQUFHLENBQUMsSUFBQSxjQUFJLEVBQUM7WUFDakIsV0FBVyxFQUFFLElBQUk7WUFDakIsTUFBTSxFQUFFLElBQUk7U0FDZixDQUFDLENBQUMsQ0FBQztRQUVKLElBQUksc0JBQVksQ0FBQyxJQUFJLENBQUMsTUFBTSxFQUFFLElBQUksQ0FBQyxNQUFNLENBQUMsQ0FBQztRQUMzQyxJQUFJLHNCQUFZLENBQUMsSUFBSSxDQUFDLE1BQU0sRUFBRSxJQUFJLENBQUMsTUFBTSxDQUFDLENBQUM7UUFDM0MsSUFBSSxzQkFBWSxDQUFDLElBQUksQ0FBQyxNQUFNLEVBQUUsSUFBSSxDQUFDLE1BQU0sRUFBRSxJQUFJLENBQUMsS0FBSyxDQUFDLENBQUM7UUFFdkQsSUFBQSxtQkFBWSxFQUFDLElBQUksQ0FBQyxNQUFNLENBQUMsQ0FBQyxNQUFNLENBQUMsSUFBSSxFQUFFLEdBQVMsRUFBRSxDQUFDLE9BQU8sQ0FBQyxHQUFHLENBQUMsR0FBRyxJQUFJLENBQUMsTUFBTSxDQUFDLElBQUksQ0FBQyxJQUFJLEVBQUUsd0ZBQXdGLENBQUMsQ0FBQyxDQUFDO0lBQ3hMLENBQUM7SUFBQSxDQUFDO0NBQ0w7QUF4QkQsc0JBd0JDO0FBQUEsQ0FBQyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBleHByZXNzLCB7IEFwcGxpY2F0aW9uIH0gZnJvbSBcImV4cHJlc3NcIjtcclxuaW1wb3J0IHsgY3JlYXRlU2VydmVyIH0gZnJvbSBcImh0dHBcIjtcclxuaW1wb3J0IGNvcnMgZnJvbSBcImNvcnNcIjtcclxuaW1wb3J0IE1hdHJpeENsaWVudCBmcm9tIFwiLi4vY2xpZW50L0NsaWVudFwiO1xyXG5pbXBvcnQgT0F1dGgyIGZyb20gXCIuLi9zdHJ1Y3R1cmVzL09BdXRoMlwiO1xyXG5cclxuaW1wb3J0IEludml0ZVJvdXRlciBmcm9tIFwiLi9yb3V0ZXJzL0ludml0ZVJvdXRlclwiO1xyXG5pbXBvcnQgTWVtYmVyUm91dGVyIGZyb20gXCIuL3JvdXRlcnMvTWVtYmVyUm91dGVyXCI7XHJcbmltcG9ydCBPQXV0aDJSb3V0ZXIgZnJvbSBcIi4vcm91dGVycy9PQXV0aDJSb3V0ZXJcIjtcclxuXHJcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIEFQSSB7XHJcbiAgICBwcm90ZWN0ZWQgY2xpZW50OiBNYXRyaXhDbGllbnQ7XHJcbiAgICBwcm90ZWN0ZWQgc2VydmVyOiBBcHBsaWNhdGlvbjtcclxuICAgIHByb3RlY3RlZCBvYXV0aDogT0F1dGgyO1xyXG5cclxuICAgIHB1YmxpYyBjb25zdHJ1Y3RvcihjbGllbnQ6IE1hdHJpeENsaWVudCkge1xyXG4gICAgICAgIHRoaXMuY2xpZW50ID0gY2xpZW50O1xyXG4gICAgICAgIHRoaXMub2F1dGggPSBuZXcgT0F1dGgyKHRoaXMuY2xpZW50KTtcclxuICAgIH07XHJcblxyXG4gICAgcHVibGljIHN0YXJ0KCk6IHZvaWQge1xyXG4gICAgICAgIHRoaXMuc2VydmVyID0gZXhwcmVzcygpO1xyXG4gICAgICAgIHRoaXMuc2VydmVyLnVzZShleHByZXNzLmpzb24oKSk7XHJcbiAgICAgICAgdGhpcy5zZXJ2ZXIudXNlKGNvcnMoe1xyXG4gICAgICAgICAgICBjcmVkZW50aWFsczogdHJ1ZSxcclxuICAgICAgICAgICAgb3JpZ2luOiB0cnVlXHJcbiAgICAgICAgfSkpO1xyXG5cclxuICAgICAgICBuZXcgSW52aXRlUm91dGVyKHRoaXMuc2VydmVyLCB0aGlzLmNsaWVudCk7XHJcbiAgICAgICAgbmV3IE1lbWJlclJvdXRlcih0aGlzLnNlcnZlciwgdGhpcy5jbGllbnQpO1xyXG4gICAgICAgIG5ldyBPQXV0aDJSb3V0ZXIodGhpcy5zZXJ2ZXIsIHRoaXMuY2xpZW50LCB0aGlzLm9hdXRoKTtcclxuXHJcbiAgICAgICAgY3JlYXRlU2VydmVyKHRoaXMuc2VydmVyKS5saXN0ZW4oODA4MCwgKCk6IHZvaWQgPT4gY29uc29sZS5sb2coYCR7dGhpcy5jbGllbnQudXRpbC50aW1lKCl9IHwgWyBNYXRyaXggQVBJIF0gTWF0cml4IHdlYnNpdGUgQVBJIG1lbWJlciBhbmQgT0F1dGgyIHJvdXRlcnMgYXJlIG9ubGluZSBhbmQgcnVubmluZy5gKSk7XHJcbiAgICB9O1xyXG59OyJdfQ==