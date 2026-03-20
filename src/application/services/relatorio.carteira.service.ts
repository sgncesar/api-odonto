import {
  RelatorioCarteiraClienteDTO,
  RelatorioCarteiraFiltroDTO,
  RelatorioCarteiraResumoDTO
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

  async exportarCsv(filters: RelatorioCarteiraFiltroDTO): Promise<string> {
    const rows = await this.repository.listarClientes(filters);
    const header = [
      "ID",
      "NOME",
      "CPF",
      "CARTEIRA",
      "SITUACAO",
      "ATIVO",
      "MENSALIDADE_ATUAL",
      "DATA_ADESAO",
      "EMPRESA",
      "REPARTICAO",
      "VENDEDOR",
      "FORMA_PAGAMENTO",
      "TOTAL_PAGO",
      "TOTAL_USUFRUIDO",
      "SALDO_CARTEIRA",
      "ULTIMO_PAGAMENTO_EM",
      "ULTIMO_TRATAMENTO_EM"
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

    return [header, ...csvRows].map((cols) => cols.map((value) => this.escapeCsv(value)).join(";")).join("\n");
  }

  private escapeCsv(value: string | number): string {
    const text = String(value ?? "");
    const escaped = text.replace(/"/g, "\"\"");
    return `"${escaped}"`;
  }

  private formatDate(value: string | null): string {
    if (!value) return "";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "";
    return date.toLocaleDateString("pt-BR");
  }
}
