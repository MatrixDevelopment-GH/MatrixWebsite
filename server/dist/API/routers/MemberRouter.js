"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
class MemberRouter {
    constructor(app, client) {
        this.app = app;
        this.client = client;
        this.router = (0, express_1.Router)();
        this.app.use("/api/v1", this.router);
        this.router.get("/get/members/:id", (req, res) => __awaiter(this, void 0, void 0, function* () {
            const guild = this.client.guilds.cache.get("755687537753718815"); // Matrix Development server 
            if (!guild)
                return res.status(404).send({ code: this.client._api.errorCodes["guildNotFound"], user: null });
            yield guild.members.fetch(req.params.id)
                .then(member => {
                return res.status(200).send({ code: "SUCCESS", user: member });
            }).catch(() => {
                return res.status(404).send({ code: this.client._api.errorCodes["memberNotFound"], user: null });
            });
        }));
    }
    ;
}
exports.default = MemberRouter;
;
