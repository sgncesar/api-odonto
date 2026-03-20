"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isAuthJwtPayload = isAuthJwtPayload;
function isAuthJwtPayload(value) {
    const payload = value;
    return Boolean(payload &&
        typeof payload.sub === "number" &&
        typeof payload.email === "string" &&
        typeof payload.nome === "string" &&
        Array.isArray(payload.perfis) &&
        Array.isArray(payload.permissoes));
}
