import AppError from "../../../application/errors/AppError";
import * as status from "../../../constraints/http.status";

export default class S4EClient {
  private readonly baseUrl: string;
  private readonly token: string;
  private readonly timeoutMs: number;

  constructor() {
    this.baseUrl = String(process.env.S4E_BASE_URL || "").trim().replace(/\/$/, "");
    this.token = String(process.env.S4E_TOKEN || "").trim();
    this.timeoutMs = Number(process.env.S4E_TIMEOUT_MS || 30000);
  }

  private ensureConfigured() {
    if (!this.baseUrl || !this.token) {
      throw new AppError("S4E nao configurada no ambiente", status.BAD_REQUEST);
    }
  }

  private async parseResponse(response: Response) {
    const text = await response.text();
    let data: unknown = null;

    try {
      data = text ? JSON.parse(text) : null;
    } catch {
      data = text;
    }

    if (!response.ok) {
      throw new AppError(
        `Erro S4E HTTP ${response.status}`,
        response.status >= 400 && response.status < 500 ? response.status : status.BAD_REQUEST
      );
    }

    return {
      httpStatus: response.status,
      data
    };
  }

  async post(path: string, body: Record<string, unknown>) {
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
    } finally {
      clearTimeout(timeout);
    }
  }

  async getBuscaAssociado(query: Record<string, unknown>) {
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
    } finally {
      clearTimeout(timeout);
    }
  }

  async getPlanos(query: Record<string, unknown>) {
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
    } finally {
      clearTimeout(timeout);
    }
  }
}
