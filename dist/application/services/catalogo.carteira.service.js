"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class CatalogoCarteiraService {
    constructor(repository) {
        this.repository = repository;
    }
    async listarBase() {
        return this.repository.listarBase();
    }
}
exports.default = CatalogoCarteiraService;
