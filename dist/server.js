"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const cors_1 = __importDefault(require("cors"));
require("dotenv/config");
const express_1 = __importDefault(require("express"));
const Errors_1 = __importDefault(require("./application/middlewares/Errors"));
const routes_1 = __importDefault(require("./application/routes/routes"));
const app = (0, express_1.default)();
const port = process.env.PORT || "4010";
app.use(express_1.default.json({ limit: "10mb" }));
app.use(express_1.default.urlencoded({ extended: true, limit: "10mb" }));
app.use((0, cors_1.default)());
app.use("/api/carteira", routes_1.default);
app.use(Errors_1.default);
app.listen(port, () => {
    console.info(`api-carteira-odonto listening on port ${port}`);
});
