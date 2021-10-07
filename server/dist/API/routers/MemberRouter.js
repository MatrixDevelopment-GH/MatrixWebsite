"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
class MemberRouter {
    constructor(app, client) {
        this.app = app;
        this.client = client;
        this.router = (0, express_1.Router)();
        this.app.use(this.router);
        this.router.get("/api/v1/get/member/:id", async (req, res) => {
            const guild = this.client.guilds.cache.get("755687537753718815"); // Matrix Development
            if (!guild) return res.status(404).send({ message: "Error 404: Server was not found. "});
            const member = await guild.members.fetch(req.params.id);
            if (!member)
                return res.status(404).send({ message: "Error 404: Member was not found." });
            return res.status(200).send(member);
        });
    }
    ;
}
exports.default = MemberRouter;
;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiR3VpbGRSb3V0ZXIuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9zcmMvQVBJL3JvdXRlcnMvR3VpbGRSb3V0ZXIudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7QUFBQSxxQ0FBaUU7QUFJakUsTUFBcUIsV0FBVztJQUs1QixZQUFtQixHQUFnQixFQUFFLE1BQW9CO1FBQ3JELElBQUksQ0FBQyxHQUFHLEdBQUcsR0FBRyxDQUFDO1FBQ2YsSUFBSSxDQUFDLE1BQU0sR0FBRyxNQUFNLENBQUM7UUFDckIsSUFBSSxDQUFDLE1BQU0sR0FBRyxJQUFBLGdCQUFNLEdBQUUsQ0FBQztRQUV2QixJQUFJLENBQUMsR0FBRyxDQUFDLEdBQUcsQ0FBQyxJQUFJLENBQUMsTUFBTSxDQUFDLENBQUM7UUFFMUIsSUFBSSxDQUFDLE1BQU0sQ0FBQyxHQUFHLENBQUMsdUJBQXVCLEVBQUUsS0FBSyxFQUFFLEdBQVksRUFBRSxHQUFhLEVBQUUsRUFBRTtZQUMzRSxNQUFNLEtBQUssR0FBVSxJQUFJLENBQUMsTUFBTSxDQUFDLE1BQU0sQ0FBQyxLQUFLLENBQUMsR0FBRyxDQUFDLEdBQUcsQ0FBQyxNQUFNLENBQUMsRUFBRSxDQUFDLENBQUM7WUFDakUsSUFBSSxDQUFDLEtBQUs7Z0JBQUUsT0FBTyxHQUFHLENBQUMsTUFBTSxDQUFDLEdBQUcsQ0FBQyxDQUFDLElBQUksQ0FBQyxFQUFFLE9BQU8sRUFBRSxrQ0FBa0MsRUFBRSxDQUFDLENBQUM7WUFFekYsT0FBTyxHQUFHLENBQUMsTUFBTSxDQUFDLEdBQUcsQ0FBQyxDQUFDLElBQUksQ0FBQyxLQUFLLENBQUMsQ0FBQztRQUN2QyxDQUFDLENBQUMsQ0FBQztJQUNQLENBQUM7SUFBQSxDQUFDO0NBQ0w7QUFuQkQsOEJBbUJDO0FBQUEsQ0FBQyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IEFwcGxpY2F0aW9uLCBSb3V0ZXIsIFJlcXVlc3QsIFJlc3BvbnNlIH0gZnJvbSBcImV4cHJlc3NcIjtcclxuaW1wb3J0IHsgR3VpbGQgfSBmcm9tIFwiZGlzY29yZC5qc1wiO1xyXG5pbXBvcnQgTWF0cml4Q2xpZW50IGZyb20gXCIuLi8uLi9jbGllbnQvQ2xpZW50XCI7XHJcblxyXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBHdWlsZFJvdXRlciB7XHJcbiAgICBwcm90ZWN0ZWQgYXBwOiBBcHBsaWNhdGlvbjtcclxuICAgIHByb3RlY3RlZCBjbGllbnQ6IE1hdHJpeENsaWVudDtcclxuICAgIHByb3RlY3RlZCByb3V0ZXI6IFJvdXRlcjtcclxuXHJcbiAgICBwdWJsaWMgY29uc3RydWN0b3IoYXBwOiBBcHBsaWNhdGlvbiwgY2xpZW50OiBNYXRyaXhDbGllbnQpIHtcclxuICAgICAgICB0aGlzLmFwcCA9IGFwcDtcclxuICAgICAgICB0aGlzLmNsaWVudCA9IGNsaWVudDtcclxuICAgICAgICB0aGlzLnJvdXRlciA9IFJvdXRlcigpO1xyXG5cclxuICAgICAgICB0aGlzLmFwcC51c2UodGhpcy5yb3V0ZXIpO1xyXG5cclxuICAgICAgICB0aGlzLnJvdXRlci5nZXQoXCIvYXBpL3YxL2dldC9ndWlsZC86aWRcIiwgYXN5bmMgKHJlcTogUmVxdWVzdCwgcmVzOiBSZXNwb25zZSkgPT4ge1xyXG4gICAgICAgICAgICBjb25zdCBndWlsZDogR3VpbGQgPSB0aGlzLmNsaWVudC5ndWlsZHMuY2FjaGUuZ2V0KHJlcS5wYXJhbXMuaWQpO1xyXG4gICAgICAgICAgICBpZiAoIWd1aWxkKSByZXR1cm4gcmVzLnN0YXR1cyg0MDQpLnNlbmQoeyBtZXNzYWdlOiBcIkVycm9yIDQwNDogU2VydmVyIHdhcyBub3QgZm91bmQuXCIgfSk7XHJcblxyXG4gICAgICAgICAgICByZXR1cm4gcmVzLnN0YXR1cygyMDApLnNlbmQoZ3VpbGQpO1xyXG4gICAgICAgIH0pO1xyXG4gICAgfTtcclxufTsiXX0=