"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const AppError_1 = __importDefault(require("../../../application/errors/AppError"));
const status = __importStar(require("../../../constraints/http.status"));
class S4EClient {
    constructor() {
        this.baseUrl = String(process.env.S4E_BASE_URL || "").trim().replace(/\/$/, "");
        this.token = String(process.env.S4E_TOKEN || "").trim();
        this.timeoutMs = Number(process.env.S4E_TIMEOUT_MS || 30000);
    }
    ensureConfigured() {
        if (!this.baseUrl || !this.token) {
            throw new AppError_1.default("S4E nao configurada no ambiente", status.BAD_REQUEST);
        }
    }
    async parseResponse(response) {
        const text = await response.text();
        let data = null;
        try {
            data = text ? JSON.parse(text) : null;
        }
        catch {
            data = text;
        }
        if (!response.ok) {
            throw new AppError_1.default(`Erro S4E HTTP ${response.status}`, response.status >= 400 && response.status < 500 ? response.status : status.BAD_REQUEST);
        }
        return {
            httpStatus: response.status,
            data
        };
    }
    async post(path, body) {
        this.ensureConfigured();
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), this.timeoutMs);
        try {
            const response = await fetch(`${this.baseUrl}${path}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    token: this.token,
                    ...body
                }),
                signal: controller.signal
            });
            return this.parseResponse(response);
        }
        finally {
            clearTimeout(timeout);
        }
    }
    async getBuscaAssociado(query) {
        this.ensureConfigured();
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), this.timeoutMs);
        try {
            const params = new URLSearchParams();
            params.set("token", this.token);
            Object.entries(query).forEach(([key, value]) => {
                if (value === undefined || value === null || value === "") {
                    return;
                }
                params.set(key, String(value));
            });
            const response = await fetch(`${this.baseUrl}/api/vendedor/buscaassociado?${params.toString()}`, {
                method: "GET",
                signal: controller.signal
            });
            return this.parseResponse(response);
        }
        finally {
            clearTimeout(timeout);
        }
    }
    async getPlanos(query) {
        this.ensureConfigured();
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), this.timeoutMs);
        try {
            const params = new URLSearchParams();
            params.set("token", this.token);
            Object.entries(query).forEach(([key, value]) => {
                if (value === undefined || value === null || value === "") {
                    return;
                }
                params.set(key, String(value));
            });
            const response = await fetch(`${this.baseUrl}/api/plano/planos?${params.toString()}`, {
                method: "GET",
                signal: controller.signal
            });
            return this.parseResponse(response);
        }
        finally {
            clearTimeout(timeout);
        }
    }
}
exports.default = S4EClient;
