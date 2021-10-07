"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const Config_1 = require("../../src/client/Config");
const node_fetch_1 = __importDefault(require("node-fetch"));
const express_session_1 = __importDefault(require("express-session"));
class OAuth2Router {
    constructor(app, client, oauth) {
        this.app = app;
        this.client = client;
        this.router = (0, express_1.Router)();
        this.oauth = oauth;
        this.app.use((0, express_session_1.default)({
            secret: Config_1.oauthOptions.ExpressToken,
            resave: false,
            saveUninitialized: false,
            cookie: {
                secure: "auto",
                sameSite: false,
                httpOnly: false,
                maxAge: 6048e5,
            },
        }));
        this.app.use("/auth", this.router);
        this.router.get("/login", (req, res) => {
            return res.redirect(`https://discord.com/api/oauth2/authorize?client_id${this.client.user.id}&redirect_url=${encodeURIComponent(Config_1.oauthOptions.callbackURL)}&response_type=code&scope=${encodeURIComponent("identify guilds")}`);
        });
        this.router.get("/logout", (req, res) => {
            req.session.destroy(null);
            return res.redirect(Config_1.oauthOptions.redirectUrl);
        });
        this.router.get("/callback", (req, res) => {
            (0, node_fetch_1.default)("https://discord.com/api/oauth/token", {
                method: "POST",
                headers: {
                    "Content-Type": "application/x-www-urlencoded",
                },
                // @ts-ignore
                body: new URLSearchParams({
                    client_id: this.client.user.id,
                    client_secret: Config_1.oauthOptions.clientSecret,
                    grant_type: "authorization_code",
                    code: req.query.code,
                    redirect_uri: Config_1.oauthOptions.callbackURL,
                    scope: "identify",
                }),
            })
                .then((res) => res.json())
                .then((res) => {
                req.session.token = res["access_token"];
                res.redirect(Config_1.oauthOptions.redirectUrl);
            });
        });
        this.router.get("/details", async (req, res) => {
            const details = await this.oauth.resolveInformation(req);
            return res.status(200).json({ message: details });
        });
    }
    ;
}
exports.default = OAuth2Router;
;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiT0F1dGgyUm91dGVyLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vQVBJL3JvdXRlcnMvT0F1dGgyUm91dGVyLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7O0FBQUEscUNBQWlFO0FBQ2pFLGdEQUFtRDtBQUNuRCw0REFBK0I7QUFDL0Isc0VBQXNDO0FBSXRDLE1BQXFCLFlBQVk7SUFNN0IsWUFBbUIsR0FBZ0IsRUFBRSxNQUFvQixFQUFFLEtBQWE7UUFDcEUsSUFBSSxDQUFDLEdBQUcsR0FBRyxHQUFHLENBQUM7UUFDZixJQUFJLENBQUMsTUFBTSxHQUFHLE1BQU0sQ0FBQztRQUNyQixJQUFJLENBQUMsTUFBTSxHQUFHLElBQUEsZ0JBQU0sR0FBRSxDQUFDO1FBQ3ZCLElBQUksQ0FBQyxLQUFLLEdBQUcsS0FBSyxDQUFDO1FBRW5CLElBQUksQ0FBQyxHQUFHLENBQUMsR0FBRyxDQUNSLElBQUEseUJBQU8sRUFBQztZQUNKLE1BQU0sRUFBRSxxQkFBWSxDQUFDLFlBQVk7WUFDakMsTUFBTSxFQUFFLEtBQUs7WUFDYixpQkFBaUIsRUFBRSxLQUFLO1lBQ3hCLE1BQU0sRUFBRTtnQkFDSixNQUFNLEVBQUUsTUFBTTtnQkFDZCxRQUFRLEVBQUUsS0FBSztnQkFDZixRQUFRLEVBQUUsS0FBSztnQkFDZixNQUFNLEVBQUUsTUFBTTthQUNqQjtTQUNKLENBQUMsQ0FDTCxDQUFDO1FBRUYsSUFBSSxDQUFDLEdBQUcsQ0FBQyxHQUFHLENBQUMsT0FBTyxFQUFFLElBQUksQ0FBQyxNQUFNLENBQUMsQ0FBQztRQUVuQyxJQUFJLENBQUMsTUFBTSxDQUFDLEdBQUcsQ0FBQyxRQUFRLEVBQUUsQ0FBQyxHQUFZLEVBQUUsR0FBYSxFQUFFLEVBQUU7WUFDdEQsT0FBTyxHQUFHLENBQUMsUUFBUSxDQUFDLHFEQUFxRCxJQUFJLENBQUMsTUFBTSxDQUFDLElBQUksQ0FBQyxFQUFFLGlCQUFpQixrQkFBa0IsQ0FBQyxxQkFBWSxDQUFDLFdBQVcsQ0FBQyw2QkFBNkIsa0JBQWtCLENBQUMsaUJBQWlCLENBQUMsRUFBRSxDQUFDLENBQUM7UUFDbk8sQ0FBQyxDQUFDLENBQUM7UUFFSCxJQUFJLENBQUMsTUFBTSxDQUFDLEdBQUcsQ0FBQyxTQUFTLEVBQUUsQ0FBQyxHQUFZLEVBQUUsR0FBYSxFQUFFLEVBQUU7WUFDdkQsR0FBRyxDQUFDLE9BQU8sQ0FBQyxPQUFPLENBQUMsSUFBSSxDQUFDLENBQUM7WUFDMUIsT0FBTyxHQUFHLENBQUMsUUFBUSxDQUFDLHFCQUFZLENBQUMsV0FBVyxDQUFDLENBQUM7UUFDbEQsQ0FBQyxDQUFDLENBQUM7UUFFSCxJQUFJLENBQUMsTUFBTSxDQUFDLEdBQUcsQ0FBQyxXQUFXLEVBQUUsQ0FBQyxHQUFZLEVBQUUsR0FBYSxFQUFFLEVBQUU7WUFDekQsSUFBQSxvQkFBSyxFQUFDLHFDQUFxQyxFQUFFO2dCQUNyQyxNQUFNLEVBQUUsTUFBTTtnQkFDZCxPQUFPLEVBQUU7b0JBQ0wsY0FBYyxFQUFFLDhCQUE4QjtpQkFDakQ7Z0JBQ0QsYUFBYTtnQkFDYixJQUFJLEVBQUUsSUFBSSxlQUFlLENBQUM7b0JBQ3RCLFNBQVMsRUFBRSxJQUFJLENBQUMsTUFBTSxDQUFDLElBQUksQ0FBQyxFQUFFO29CQUM5QixhQUFhLEVBQUUscUJBQVksQ0FBQyxZQUFZO29CQUN4QyxVQUFVLEVBQUUsb0JBQW9CO29CQUNoQyxJQUFJLEVBQUUsR0FBRyxDQUFDLEtBQUssQ0FBQyxJQUFJO29CQUNwQixZQUFZLEVBQUUscUJBQVksQ0FBQyxXQUFXO29CQUN0QyxLQUFLLEVBQUUsVUFBVTtpQkFDcEIsQ0FBQzthQUNMLENBQUM7aUJBQ0QsSUFBSSxDQUFDLENBQUMsR0FBRyxFQUFFLEVBQUUsQ0FBQyxHQUFHLENBQUMsSUFBSSxFQUFFLENBQUM7aUJBQ3pCLElBQUksQ0FBQyxDQUFDLEdBQUcsRUFBRSxFQUFFO2dCQUNWLEdBQUcsQ0FBQyxPQUFPLENBQUMsS0FBSyxHQUFHLEdBQUcsQ0FBQyxjQUFjLENBQUMsQ0FBQztnQkFDeEMsR0FBRyxDQUFDLFFBQVEsQ0FBQyxxQkFBWSxDQUFDLFdBQVcsQ0FBQyxDQUFDO1lBQzNDLENBQUMsQ0FBQyxDQUFDO1FBQ1gsQ0FBQyxDQUFDLENBQUM7UUFFSCxJQUFJLENBQUMsTUFBTSxDQUFDLEdBQUcsQ0FBQyxVQUFVLEVBQUUsS0FBSyxFQUFFLEdBQVksRUFBRSxHQUFhLEVBQUUsRUFBRTtZQUM5RCxNQUFNLE9BQU8sR0FBRyxNQUFNLElBQUksQ0FBQyxLQUFLLENBQUMsa0JBQWtCLENBQUMsR0FBRyxDQUFDLENBQUM7WUFDekQsT0FBTyxHQUFHLENBQUMsTUFBTSxDQUFDLEdBQUcsQ0FBQyxDQUFDLElBQUksQ0FBQyxFQUFFLE9BQU8sRUFBRSxPQUFPLEVBQUUsQ0FBQyxDQUFDO1FBQ3RELENBQUMsQ0FBQyxDQUFDO0lBQ1AsQ0FBQztJQUFBLENBQUM7Q0FDTDtBQWpFRCwrQkFpRUM7QUFBQSxDQUFDIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgQXBwbGljYXRpb24sIFJvdXRlciwgUmVxdWVzdCwgUmVzcG9uc2UgfSBmcm9tIFwiZXhwcmVzc1wiO1xyXG5pbXBvcnQgeyBvYXV0aE9wdGlvbnMgfSBmcm9tIFwiLi4vLi4vY2xpZW50L0NvbmZpZ1wiO1xyXG5pbXBvcnQgZmV0Y2ggZnJvbSBcIm5vZGUtZmV0Y2hcIjtcclxuaW1wb3J0IHNlc3Npb24gZnJvbSBcImV4cHJlc3Mtc2Vzc2lvblwiO1xyXG5pbXBvcnQgT0F1dGgyIGZyb20gXCIuLi8uLi9zdHJ1Y3R1cmVzL09BdXRoMlwiO1xyXG5pbXBvcnQgTWF0cml4Q2xpZW50IGZyb20gXCIuLi8uLi9jbGllbnQvQ2xpZW50XCI7XHJcblxyXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBPQXV0aDJSb3V0ZXIge1xyXG4gICAgcHJvdGVjdGVkIGNsaWVudDogTWF0cml4Q2xpZW50O1xyXG4gICAgcHJvdGVjdGVkIGFwcDogQXBwbGljYXRpb247XHJcbiAgICBwcm90ZWN0ZWQgcm91dGVyOiBSb3V0ZXI7XHJcbiAgICBwcm90ZWN0ZWQgb2F1dGg6IE9BdXRoMjtcclxuXHJcbiAgICBwdWJsaWMgY29uc3RydWN0b3IoYXBwOiBBcHBsaWNhdGlvbiwgY2xpZW50OiBNYXRyaXhDbGllbnQsIG9hdXRoOiBPQXV0aDIpIHtcclxuICAgICAgICB0aGlzLmFwcCA9IGFwcDtcclxuICAgICAgICB0aGlzLmNsaWVudCA9IGNsaWVudDtcclxuICAgICAgICB0aGlzLnJvdXRlciA9IFJvdXRlcigpO1xyXG4gICAgICAgIHRoaXMub2F1dGggPSBvYXV0aDtcclxuXHJcbiAgICAgICAgdGhpcy5hcHAudXNlKFxyXG4gICAgICAgICAgICBzZXNzaW9uKHtcclxuICAgICAgICAgICAgICAgIHNlY3JldDogb2F1dGhPcHRpb25zLkV4cHJlc3NUb2tlbixcclxuICAgICAgICAgICAgICAgIHJlc2F2ZTogZmFsc2UsXHJcbiAgICAgICAgICAgICAgICBzYXZlVW5pbml0aWFsaXplZDogZmFsc2UsXHJcbiAgICAgICAgICAgICAgICBjb29raWU6IHtcclxuICAgICAgICAgICAgICAgICAgICBzZWN1cmU6IFwiYXV0b1wiLFxyXG4gICAgICAgICAgICAgICAgICAgIHNhbWVTaXRlOiBmYWxzZSxcclxuICAgICAgICAgICAgICAgICAgICBodHRwT25seTogZmFsc2UsXHJcbiAgICAgICAgICAgICAgICAgICAgbWF4QWdlOiA2MDQ4ZTUsXHJcbiAgICAgICAgICAgICAgICB9LFxyXG4gICAgICAgICAgICB9KVxyXG4gICAgICAgICk7XHJcblxyXG4gICAgICAgIHRoaXMuYXBwLnVzZShcIi9hdXRoXCIsIHRoaXMucm91dGVyKTtcclxuXHJcbiAgICAgICAgdGhpcy5yb3V0ZXIuZ2V0KFwiL2xvZ2luXCIsIChyZXE6IFJlcXVlc3QsIHJlczogUmVzcG9uc2UpID0+IHtcclxuICAgICAgICAgICAgcmV0dXJuIHJlcy5yZWRpcmVjdChgaHR0cHM6Ly9kaXNjb3JkLmNvbS9hcGkvb2F1dGgyL2F1dGhvcml6ZT9jbGllbnRfaWQke3RoaXMuY2xpZW50LnVzZXIuaWR9JnJlZGlyZWN0X3VybD0ke2VuY29kZVVSSUNvbXBvbmVudChvYXV0aE9wdGlvbnMuY2FsbGJhY2tVUkwpfSZyZXNwb25zZV90eXBlPWNvZGUmc2NvcGU9JHtlbmNvZGVVUklDb21wb25lbnQoXCJpZGVudGlmeSBndWlsZHNcIil9YCk7XHJcbiAgICAgICAgfSk7XHJcblxyXG4gICAgICAgIHRoaXMucm91dGVyLmdldChcIi9sb2dvdXRcIiwgKHJlcTogUmVxdWVzdCwgcmVzOiBSZXNwb25zZSkgPT4ge1xyXG4gICAgICAgICAgICByZXEuc2Vzc2lvbi5kZXN0cm95KG51bGwpO1xyXG4gICAgICAgICAgICByZXR1cm4gcmVzLnJlZGlyZWN0KG9hdXRoT3B0aW9ucy5yZWRpcmVjdFVybCk7XHJcbiAgICAgICAgfSk7XHJcblxyXG4gICAgICAgIHRoaXMucm91dGVyLmdldChcIi9jYWxsYmFja1wiLCAocmVxOiBSZXF1ZXN0LCByZXM6IFJlc3BvbnNlKSA9PiB7XHJcbiAgICAgICAgICAgIGZldGNoKFwiaHR0cHM6Ly9kaXNjb3JkLmNvbS9hcGkvb2F1dGgvdG9rZW5cIiwge1xyXG4gICAgICAgICAgICAgICAgICAgIG1ldGhvZDogXCJQT1NUXCIsXHJcbiAgICAgICAgICAgICAgICAgICAgaGVhZGVyczoge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL3gtd3d3LXVybGVuY29kZWRcIixcclxuICAgICAgICAgICAgICAgICAgICB9LFxyXG4gICAgICAgICAgICAgICAgICAgIC8vIEB0cy1pZ25vcmVcclxuICAgICAgICAgICAgICAgICAgICBib2R5OiBuZXcgVVJMU2VhcmNoUGFyYW1zKHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgY2xpZW50X2lkOiB0aGlzLmNsaWVudC51c2VyLmlkLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICBjbGllbnRfc2VjcmV0OiBvYXV0aE9wdGlvbnMuY2xpZW50U2VjcmV0LFxyXG4gICAgICAgICAgICAgICAgICAgICAgICBncmFudF90eXBlOiBcImF1dGhvcml6YXRpb25fY29kZVwiLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICBjb2RlOiByZXEucXVlcnkuY29kZSxcclxuICAgICAgICAgICAgICAgICAgICAgICAgcmVkaXJlY3RfdXJpOiBvYXV0aE9wdGlvbnMuY2FsbGJhY2tVUkwsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHNjb3BlOiBcImlkZW50aWZ5XCIsXHJcbiAgICAgICAgICAgICAgICAgICAgfSksXHJcbiAgICAgICAgICAgICAgICB9KVxyXG4gICAgICAgICAgICAgICAgLnRoZW4oKHJlcykgPT4gcmVzLmpzb24oKSlcclxuICAgICAgICAgICAgICAgIC50aGVuKChyZXMpID0+IHtcclxuICAgICAgICAgICAgICAgICAgICByZXEuc2Vzc2lvbi50b2tlbiA9IHJlc1tcImFjY2Vzc190b2tlblwiXTtcclxuICAgICAgICAgICAgICAgICAgICByZXMucmVkaXJlY3Qob2F1dGhPcHRpb25zLnJlZGlyZWN0VXJsKTtcclxuICAgICAgICAgICAgICAgIH0pO1xyXG4gICAgICAgIH0pO1xyXG5cclxuICAgICAgICB0aGlzLnJvdXRlci5nZXQoXCIvZGV0YWlsc1wiLCBhc3luYyAocmVxOiBSZXF1ZXN0LCByZXM6IFJlc3BvbnNlKSA9PiB7XHJcbiAgICAgICAgICAgIGNvbnN0IGRldGFpbHMgPSBhd2FpdCB0aGlzLm9hdXRoLnJlc29sdmVJbmZvcm1hdGlvbihyZXEpO1xyXG4gICAgICAgICAgICByZXR1cm4gcmVzLnN0YXR1cygyMDApLmpzb24oeyBtZXNzYWdlOiBkZXRhaWxzIH0pO1xyXG4gICAgICAgIH0pO1xyXG4gICAgfTtcclxufTsiXX0=