"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const discord_akairo_1 = require("discord-akairo");
class PrivateInhibitor extends discord_akairo_1.Inhibitor {
    constructor() {
        super("ownerOnly", {
            reason: "ownerOnly",
            category: "client",
            priority: 2
        });
    }
    ;
    async exec(message, command) {
        return command.ownerOnly && !this.client.ownerID.includes(message.author.id) ? true : false;
    }
    ;
}
exports.default = PrivateInhibitor;
;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiUHJpdmF0ZS5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL3NyYy9pbmhpYml0b3JzL1ByaXZhdGUudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7QUFBQSxtREFBb0Q7QUFHcEQsTUFBcUIsZ0JBQWlCLFNBQVEsMEJBQVM7SUFDbkQ7UUFDSSxLQUFLLENBQUMsV0FBVyxFQUFFO1lBQ2YsTUFBTSxFQUFFLFdBQVc7WUFDbkIsUUFBUSxFQUFFLFFBQVE7WUFDbEIsUUFBUSxFQUFFLENBQUM7U0FDZCxDQUFDLENBQUM7SUFDUCxDQUFDO0lBQUEsQ0FBQztJQUVLLEtBQUssQ0FBQyxJQUFJLENBQUMsT0FBZ0IsRUFBRSxPQUFnQjtRQUNoRCxPQUFPLE9BQU8sQ0FBQyxTQUFTLElBQUksQ0FBQyxJQUFJLENBQUMsTUFBTSxDQUFDLE9BQU8sQ0FBQyxRQUFRLENBQUMsT0FBTyxDQUFDLE1BQU0sQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDLENBQUMsSUFBSSxDQUFDLENBQUMsQ0FBQyxLQUFLLENBQUM7SUFDaEcsQ0FBQztJQUFBLENBQUM7Q0FDTDtBQVpELG1DQVlDO0FBQUEsQ0FBQyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IEluaGliaXRvciwgQ29tbWFuZCB9IGZyb20gXCJkaXNjb3JkLWFrYWlyb1wiO1xyXG5pbXBvcnQgeyBNZXNzYWdlIH0gZnJvbSBcImRpc2NvcmQuanNcIjtcclxuXHJcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFByaXZhdGVJbmhpYml0b3IgZXh0ZW5kcyBJbmhpYml0b3Ige1xyXG4gICAgcHVibGljIGNvbnN0cnVjdG9yKCkge1xyXG4gICAgICAgIHN1cGVyKFwib3duZXJPbmx5XCIsIHtcclxuICAgICAgICAgICAgcmVhc29uOiBcIm93bmVyT25seVwiLFxyXG4gICAgICAgICAgICBjYXRlZ29yeTogXCJjbGllbnRcIixcclxuICAgICAgICAgICAgcHJpb3JpdHk6IDJcclxuICAgICAgICB9KTtcclxuICAgIH07XHJcblxyXG4gICAgcHVibGljIGFzeW5jIGV4ZWMobWVzc2FnZTogTWVzc2FnZSwgY29tbWFuZDogQ29tbWFuZCk6IFByb21pc2U8Ym9vbGVhbj4ge1xyXG4gICAgICAgIHJldHVybiBjb21tYW5kLm93bmVyT25seSAmJiAhdGhpcy5jbGllbnQub3duZXJJRC5pbmNsdWRlcyhtZXNzYWdlLmF1dGhvci5pZCkgPyB0cnVlIDogZmFsc2U7XHJcbiAgICB9O1xyXG59OyJdfQ==