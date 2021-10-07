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
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiQVBJLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vc3JjL0FQSS9BUEkudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7QUFBQSxzREFBK0M7QUFDL0MsK0JBQW9DO0FBQ3BDLGdEQUF3QjtBQUV4QixrRUFBMEM7QUFFMUMsMEVBQWtEO0FBQ2xELDBFQUFrRDtBQUVsRCxNQUFxQixHQUFHO0lBS3BCLFlBQW1CLE1BQW9CO1FBQ25DLElBQUksQ0FBQyxNQUFNLEdBQUcsTUFBTSxDQUFDO1FBQ3JCLElBQUksQ0FBQyxLQUFLLEdBQUcsSUFBSSxnQkFBTSxDQUFDLElBQUksQ0FBQyxNQUFNLENBQUMsQ0FBQztJQUN6QyxDQUFDO0lBQUEsQ0FBQztJQUVLLEtBQUs7UUFDUixJQUFJLENBQUMsTUFBTSxHQUFHLElBQUEsaUJBQU8sR0FBRSxDQUFDO1FBQ3hCLElBQUksQ0FBQyxNQUFNLENBQUMsR0FBRyxDQUFDLGlCQUFPLENBQUMsSUFBSSxFQUFFLENBQUMsQ0FBQztRQUNoQyxJQUFJLENBQUMsTUFBTSxDQUFDLEdBQUcsQ0FBQyxJQUFBLGNBQUksRUFBQztZQUNqQixXQUFXLEVBQUUsSUFBSTtZQUNqQixNQUFNLEVBQUUsSUFBSTtTQUNmLENBQUMsQ0FBQyxDQUFDO1FBRUosSUFBSSxzQkFBWSxDQUFDLElBQUksQ0FBQyxNQUFNLEVBQUUsSUFBSSxDQUFDLE1BQU0sQ0FBQyxDQUFDO1FBQzNDLElBQUksc0JBQVksQ0FBQyxJQUFJLENBQUMsTUFBTSxFQUFFLElBQUksQ0FBQyxNQUFNLEVBQUUsSUFBSSxDQUFDLEtBQUssQ0FBQyxDQUFDO1FBRXZELElBQUEsbUJBQVksRUFBQyxJQUFJLENBQUMsTUFBTSxDQUFDLENBQUMsTUFBTSxDQUFDLElBQUksRUFBRSxHQUFTLEVBQUUsQ0FBQyxPQUFPLENBQUMsR0FBRyxDQUFDLEdBQUcsSUFBSSxDQUFDLE1BQU0sQ0FBQyxJQUFJLENBQUMsSUFBSSxFQUFFLHdGQUF3RixDQUFDLENBQUMsQ0FBQztJQUN4TCxDQUFDO0lBQUEsQ0FBQztDQUNMO0FBdkJELHNCQXVCQztBQUFBLENBQUMiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgZXhwcmVzcywgeyBBcHBsaWNhdGlvbiB9IGZyb20gXCJleHByZXNzXCI7XHJcbmltcG9ydCB7IGNyZWF0ZVNlcnZlciB9IGZyb20gXCJodHRwXCI7XHJcbmltcG9ydCBjb3JzIGZyb20gXCJjb3JzXCI7XHJcbmltcG9ydCBNYXRyaXhDbGllbnQgZnJvbSBcIi4uL2NsaWVudC9DbGllbnRcIjtcclxuaW1wb3J0IE9BdXRoMiBmcm9tIFwiLi4vc3RydWN0dXJlcy9PQXV0aDJcIjtcclxuXHJcbmltcG9ydCBNZW1iZXJSb3V0ZXIgZnJvbSBcIi4vcm91dGVycy9NZW1iZXJSb3V0ZXJcIjtcclxuaW1wb3J0IE9BdXRoMlJvdXRlciBmcm9tIFwiLi9yb3V0ZXJzL09BdXRoMlJvdXRlclwiO1xyXG5cclxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgQVBJIHtcclxuICAgIHByb3RlY3RlZCBjbGllbnQ6IE1hdHJpeENsaWVudDtcclxuICAgIHByb3RlY3RlZCBzZXJ2ZXI6IEFwcGxpY2F0aW9uO1xyXG4gICAgcHJvdGVjdGVkIG9hdXRoOiBPQXV0aDI7XHJcblxyXG4gICAgcHVibGljIGNvbnN0cnVjdG9yKGNsaWVudDogTWF0cml4Q2xpZW50KSB7XHJcbiAgICAgICAgdGhpcy5jbGllbnQgPSBjbGllbnQ7XHJcbiAgICAgICAgdGhpcy5vYXV0aCA9IG5ldyBPQXV0aDIodGhpcy5jbGllbnQpO1xyXG4gICAgfTtcclxuXHJcbiAgICBwdWJsaWMgc3RhcnQoKTogdm9pZCB7XHJcbiAgICAgICAgdGhpcy5zZXJ2ZXIgPSBleHByZXNzKCk7XHJcbiAgICAgICAgdGhpcy5zZXJ2ZXIudXNlKGV4cHJlc3MuanNvbigpKTtcclxuICAgICAgICB0aGlzLnNlcnZlci51c2UoY29ycyh7XHJcbiAgICAgICAgICAgIGNyZWRlbnRpYWxzOiB0cnVlLFxyXG4gICAgICAgICAgICBvcmlnaW46IHRydWVcclxuICAgICAgICB9KSk7XHJcblxyXG4gICAgICAgIG5ldyBNZW1iZXJSb3V0ZXIodGhpcy5zZXJ2ZXIsIHRoaXMuY2xpZW50KTtcclxuICAgICAgICBuZXcgT0F1dGgyUm91dGVyKHRoaXMuc2VydmVyLCB0aGlzLmNsaWVudCwgdGhpcy5vYXV0aCk7XHJcblxyXG4gICAgICAgIGNyZWF0ZVNlcnZlcih0aGlzLnNlcnZlcikubGlzdGVuKDg4ODgsICgpOiB2b2lkID0+IGNvbnNvbGUubG9nKGAke3RoaXMuY2xpZW50LnV0aWwudGltZSgpfSB8IFsgTWF0cml4IEFQSSBdIE1hdHJpeCB3ZWJzaXRlIEFQSSBtZW1iZXIgYW5kIE9BdXRoMiByb3V0ZXJzIGFyZSBvbmxpbmUgYW5kIHJ1bm5pbmcuYCkpO1xyXG4gICAgfTtcclxufTsiXX0=