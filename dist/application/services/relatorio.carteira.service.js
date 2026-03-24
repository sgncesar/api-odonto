"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class RelatorioCarteiraService {
    constructor(repository) {
        this.repository = repository;
    }
    async resumo() {
        return this.repository.resumo();
    }
    async listarClientes(filters) {
        return this.repository.listarClientes(filters);
    }
    async listarTelefones(filters) {
        return this.repository.listarContatos(filters, ["CELULAR", "FIXO", "WHATSAPP", "TRABALHO"]);
    }
    async listarEmails(filters) {
        return this.repository.listarContatos(filters, ["EMAIL"]);
    }
    async listarResumoVendedores(filters) {
        return this.repository.listarResumoPorVendedor(filters);
    }
    async listarResumoEmpresas(filters) {
        return this.repository.listarResumoPorEmpresa(filters);
    }
    async listarSemVendedor(filters) {
        return this.repository.listarClientes({ ...filters, semVendedor: true });
    }
    async listarOperacoesConcluidasPorVendedor(filters) {
        return this.repository.listarOperacoesConcluidasPorVendedor(filters);
    }
    async exportarCsv(filters) {
        const rows = await this.repository.listarClientes(filters);
        const header = [
            "ID", "NOME", "CPF", "CARTEIRA", "SITUACAO", "ATIVO", "MENSALIDADE_ATUAL", "DATA_ADESAO",
            "EMPRESA", "REPARTICAO", "VENDEDOR", "FORMA_PAGAMENTO", "TOTAL_PAGO", "TOTAL_USUFRUIDO",
            "SALDO_CARTEIRA", "ULTIMO_PAGAMENTO_EM", "ULTIMO_TRATAMENTO_EM"
        ];
        const csvRows = rows.map((row) => [
            row.id,
            row.nome,
            row.cpf ?? "",
            row.numeroCarteira ?? "",
            row.situacao,
            row.ativo ? "SIM" : "NAO",
            row.mensalidadeAtual.toFixed(2),
            this.formatDate(row.dataAdesao),
            row.empresaConvenioNome ?? "",
            row.reparticaoNome ?? "",
            row.vendedorNome ?? "",
            row.formaPagamentoDescricao ?? "",
            row.totalPago.toFixed(2),
            row.totalUsufruido.toFixed(2),
            row.saldoCarteira.toFixed(2),
            this.formatDate(row.ultimoPagamentoEm),
            this.formatDate(row.ultimoTratamentoEm)
        ]);
        return this.toCsv([header, ...csvRows]);
    }
    async exportarTelefonesCsv(filters) {
        const rows = await this.listarTelefones(filters);
        return this.toCsv([
            ["CLIENTE_ID", "NOME", "CPF", "CARTEIRA", "EMPRESA", "VENDEDOR", "TIPO", "TELEFONE", "PRINCIPAL"],
            ...rows.map((row) => [row.clienteId, row.nome, row.cpf ?? "", row.numeroCarteira ?? "", row.empresaConvenioNome ?? "", row.vendedorNome ?? "", row.tipoContato, row.valor, row.principal ? "SIM" : "NAO"])
        ]);
    }
    async exportarEmailsCsv(filters) {
        const rows = await this.listarEmails(filters);
        return this.toCsv([
            ["CLIENTE_ID", "NOME", "CPF", "CARTEIRA", "EMPRESA", "VENDEDOR", "TIPO", "EMAIL", "PRINCIPAL"],
            ...rows.map((row) => [row.clienteId, row.nome, row.cpf ?? "", row.numeroCarteira ?? "", row.empresaConvenioNome ?? "", row.vendedorNome ?? "", row.tipoContato, row.valor, row.principal ? "SIM" : "NAO"])
        ]);
    }
    async exportarResumoOperacionalCsv(rows, primeiraColuna) {
        return this.toCsv([
            [primeiraColuna, "NOME", "TOTAL_CLIENTES", "TOTAL_ATIVOS", "TOTAL_SEM_VENDEDOR", "TOTAL_MENSALIDADE", "TOTAL_PAGO", "TOTAL_USUFRUIDO", "OPERACOES_CONCLUIDAS"],
            ...rows.map((row) => [
                row.id ?? "",
                row.nome,
                row.totalClientes,
                row.totalAtivos,
                row.totalSemVendedor,
                row.totalMensalidade.toFixed(2),
                row.totalPago.toFixed(2),
                row.totalUsufruido.toFixed(2),
                row.totalOperacoesConcluidas
            ])
        ]);
    }
    toCsv(rows) {
        return rows.map((cols) => cols.map((value) => this.escapeCsv(value)).join(";")).join("\n");
    }
    escapeCsv(value) {
        const text = String(value ?? "");
        const escaped = text.replace(/"/g, '""');
        return `"${escaped}"`;
    }
    formatDate(value) {
        if (!value)
            return "";
        const date = new Date(value);
        if (Number.isNaN(date.getTime()))
            return "";
        return date.toLocaleDateString("pt-BR");
    }
}
exports.default = RelatorioCarteiraService;
