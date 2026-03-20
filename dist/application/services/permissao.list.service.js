"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class PermissaoListService {
    constructor(permissaoRepository) {
        this.permissaoRepository = permissaoRepository;
    }
    async listarTodas() {
        return this.permissaoRepository.listarTodas();
    }
}
exports.default = PermissaoListService;
