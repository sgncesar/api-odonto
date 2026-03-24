import {
  RelatorioCarteiraClienteDTO,
  RelatorioCarteiraContatoDTO,
  RelatorioCarteiraFiltroDTO,
  RelatorioCarteiraResumoDTO,
  RelatorioCarteiraResumoOperacionalDTO
} from "../dtos/relatorio.carteira.dto";
import RelatorioCarteiraDbRepository from "../../infrastructure/database/repository/relatorio.carteira.db.repository";

export default class RelatorioCarteiraService {
  constructor(private readonly repository: RelatorioCarteiraDbRepository) {}

  async resumo(): Promise<RelatorioCarteiraResumoDTO> {
    return this.repository.resumo();
  }

  async listarClientes(filters: RelatorioCarteiraFiltroDTO): Promise<RelatorioCarteiraClienteDTO[]> {
    return this.repository.listarClientes(filters);
  }

  async listarTelefones(filters: RelatorioCarteiraFiltroDTO): Promise<RelatorioCarteiraContatoDTO[]> {
    return this.repository.listarContatos(filters, ["CELULAR", "FIXO", "WHATSAPP", "TRABALHO"]);
  }

  async listarEmails(filters: RelatorioCarteiraFiltroDTO): Promise<RelatorioCarteiraContatoDTO[]> {
    return this.repository.listarContatos(filters, ["EMAIL"]);
  }

  async listarResumoVendedores(filters: RelatorioCarteiraFiltroDTO): Promise<RelatorioCarteiraResumoOperacionalDTO[]> {
    return this.repository.listarResumoPorVendedor(filters);
  }

  async listarResumoEmpresas(filters: RelatorioCarteiraFiltroDTO): Promise<RelatorioCarteiraResumoOperacionalDTO[]> {
    return this.repository.listarResumoPorEmpresa(filters);
  }

  async listarSemVendedor(filters: RelatorioCarteiraFiltroDTO): Promise<RelatorioCarteiraClienteDTO[]> {
    return this.repository.listarClientes({ ...filters, semVendedor: true });
  }

  async listarOperacoesConcluidasPorVendedor(filters: RelatorioCarteiraFiltroDTO): Promise<RelatorioCarteiraResumoOperacionalDTO[]> {
    return this.repository.listarOperacoesConcluidasPorVendedor(filters);
  }

  async exportarCsv(filters: RelatorioCarteiraFiltroDTO): Promise<string> {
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

  async exportarTelefonesCsv(filters: RelatorioCarteiraFiltroDTO): Promise<string> {
    const rows = await this.listarTelefones(filters);
    return this.toCsv([
      ["CLIENTE_ID", "NOME", "CPF", "CARTEIRA", "EMPRESA", "VENDEDOR", "TIPO", "TELEFONE", "PRINCIPAL"],
      ...rows.map((row) => [row.clienteId, row.nome, row.cpf ?? "", row.numeroCarteira ?? "", row.empresaConvenioNome ?? "", row.vendedorNome ?? "", row.tipoContato, row.valor, row.principal ? "SIM" : "NAO"])
    ]);
  }

  async exportarEmailsCsv(filters: RelatorioCarteiraFiltroDTO): Promise<string> {
    const rows = await this.listarEmails(filters);
    return this.toCsv([
      ["CLIENTE_ID", "NOME", "CPF", "CARTEIRA", "EMPRESA", "VENDEDOR", "TIPO", "EMAIL", "PRINCIPAL"],
      ...rows.map((row) => [row.clienteId, row.nome, row.cpf ?? "", row.numeroCarteira ?? "", row.empresaConvenioNome ?? "", row.vendedorNome ?? "", row.tipoContato, row.valor, row.principal ? "SIM" : "NAO"])
    ]);
  }

  async exportarResumoOperacionalCsv(rows: RelatorioCarteiraResumoOperacionalDTO[], primeiraColuna: string): Promise<string> {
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

  private toCsv(rows: Array<Array<string | number>>): string {
    return rows.map((cols) => cols.map((value) => this.escapeCsv(value)).join(";")).join("\n");
  }

  private escapeCsv(value: string | number): string {
    const text = String(value ?? "");
    const escaped = text.replace(/"/g, '""');
    return `"${escaped}"`;
  }

  private formatDate(value: string | null): string {
    if (!value) return "";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "";
    return date.toLocaleDateString("pt-BR");
  }
}
