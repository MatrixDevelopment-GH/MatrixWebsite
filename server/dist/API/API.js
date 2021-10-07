"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const http_1 = require("http");
const cors_1 = __importDefault(require("cors"));
const MemberRouter_1 = __importDefault(require("./routers/MemberRouter"));
class API {
    constructor(client) {
        this.client = client;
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
        (0, http_1.createServer)(this.server).listen(8888, () => console.log(`${this.client.util.time()} | [ Matrix Website API ] Matrix website API is online and running.`));
    }
    ;
}
exports.default = API;
;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiQVBJLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vc3JjL0FQSS9BUEkudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7QUFBQSxzREFBK0M7QUFDL0MsK0JBQW9DO0FBQ3BDLGdEQUF3QjtBQUd4Qix3RUFBZ0Q7QUFFaEQsTUFBcUIsR0FBRztJQUlwQixZQUFtQixNQUFvQjtRQUNuQyxJQUFJLENBQUMsTUFBTSxHQUFHLE1BQU0sQ0FBQztJQUN6QixDQUFDO0lBQUEsQ0FBQztJQUVLLEtBQUs7UUFDUixJQUFJLENBQUMsTUFBTSxHQUFHLElBQUEsaUJBQU8sR0FBRSxDQUFDO1FBQ3hCLElBQUksQ0FBQyxNQUFNLENBQUMsR0FBRyxDQUFDLGlCQUFPLENBQUMsSUFBSSxFQUFFLENBQUMsQ0FBQztRQUNoQyxJQUFJLENBQUMsTUFBTSxDQUFDLEdBQUcsQ0FBQyxJQUFBLGNBQUksRUFBQztZQUNqQixXQUFXLEVBQUUsSUFBSTtZQUNqQixNQUFNLEVBQUUsSUFBSTtTQUNmLENBQUMsQ0FBQyxDQUFDO1FBRUosSUFBSSxxQkFBVyxDQUFDLElBQUksQ0FBQyxNQUFNLEVBQUUsSUFBSSxDQUFDLE1BQU0sQ0FBQyxDQUFDO1FBRTFDLElBQUEsbUJBQVksRUFBQyxJQUFJLENBQUMsTUFBTSxDQUFDLENBQUMsTUFBTSxDQUFDLElBQUksRUFBRSxHQUFTLEVBQUUsQ0FBQyxPQUFPLENBQUMsR0FBRyxDQUFDLEdBQUcsSUFBSSxDQUFDLE1BQU0sQ0FBQyxJQUFJLENBQUMsSUFBSSxFQUFFLHNFQUFzRSxDQUFDLENBQUMsQ0FBQztJQUN0SyxDQUFDO0lBQUEsQ0FBQztDQUNMO0FBcEJELHNCQW9CQztBQUFBLENBQUMiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgZXhwcmVzcywgeyBBcHBsaWNhdGlvbiB9IGZyb20gXCJleHByZXNzXCI7XHJcbmltcG9ydCB7IGNyZWF0ZVNlcnZlciB9IGZyb20gXCJodHRwXCI7XHJcbmltcG9ydCBjb3JzIGZyb20gXCJjb3JzXCI7XHJcbmltcG9ydCBNYXRyaXhDbGllbnQgZnJvbSBcIi4uL2NsaWVudC9DbGllbnRcIjtcclxuXHJcbmltcG9ydCBHdWlsZFJvdXRlciBmcm9tIFwiLi9yb3V0ZXJzL0d1aWxkUm91dGVyXCI7XHJcblxyXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBBUEkge1xyXG4gICAgcHJvdGVjdGVkIGNsaWVudDogTWF0cml4Q2xpZW50O1xyXG4gICAgcHJvdGVjdGVkIHNlcnZlcjogQXBwbGljYXRpb247XHJcblxyXG4gICAgcHVibGljIGNvbnN0cnVjdG9yKGNsaWVudDogTWF0cml4Q2xpZW50KSB7XHJcbiAgICAgICAgdGhpcy5jbGllbnQgPSBjbGllbnQ7XHJcbiAgICB9O1xyXG5cclxuICAgIHB1YmxpYyBzdGFydCgpOiB2b2lkIHtcclxuICAgICAgICB0aGlzLnNlcnZlciA9IGV4cHJlc3MoKTtcclxuICAgICAgICB0aGlzLnNlcnZlci51c2UoZXhwcmVzcy5qc29uKCkpO1xyXG4gICAgICAgIHRoaXMuc2VydmVyLnVzZShjb3JzKHtcclxuICAgICAgICAgICAgY3JlZGVudGlhbHM6IHRydWUsXHJcbiAgICAgICAgICAgIG9yaWdpbjogdHJ1ZVxyXG4gICAgICAgIH0pKTtcclxuXHJcbiAgICAgICAgbmV3IEd1aWxkUm91dGVyKHRoaXMuc2VydmVyLCB0aGlzLmNsaWVudCk7XHJcblxyXG4gICAgICAgIGNyZWF0ZVNlcnZlcih0aGlzLnNlcnZlcikubGlzdGVuKDg4ODgsICgpOiB2b2lkID0+IGNvbnNvbGUubG9nKGAke3RoaXMuY2xpZW50LnV0aWwudGltZSgpfSB8IFsgTWF0cml4IFdlYnNpdGUgQVBJIF06IE1hdHJpeCB3ZWJzaXRlIEFQSSBpcyBvbmxpbmUgYW5kIHJ1bm5pbmcuYCkpO1xyXG4gICAgfTtcclxufTsiXX0=