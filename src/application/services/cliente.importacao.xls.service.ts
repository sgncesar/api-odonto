import { execFile } from "child_process";
import { promises as fs } from "fs";
import os from "os";
import path from "path";
import { promisify } from "util";
import AppError from "../errors/AppError";
import * as status from "../../constraints/http.status";
import ClienteEntity from "../../domain/entity/cliente.entity";
import DependenteEntity from "../../domain/entity/dependente.entity";
import ClienteRepository from "../../domain/repository/cliente.repository";
import DependenteRepository from "../../domain/repository/dependente.repository";
import {
  ImportarClientesXlsInput,
  ImportarClientesXlsOutput,
  PreviewImportacaoClientesXlsItem,
  PreviewImportacaoClientesXlsOutput
} from "../dtos/cliente.importacao.xls.dto";
import S4EImportSupportDbRepository from "../../infrastructure/database/repository/s4e.import.support.db.repository";

const execFileAsync = promisify(execFile);

interface ParsedSheet {
  rows: string[][];
}

interface PlanilhaRegistro {
  codigo: string;
  responsavel: string;
  usuario: string;
  sexo: string;
  nomeMae: string;
  nascimento: string;
  parentesco: string;
  codigoEmpresa: string;
  nomeFantasia: string;
  centroCusto: string;
  cep: string;
  tipoLogradouro: string;
  endereco: string;
  numero: string;
  complemento: string;
  bairro: string;
  municipio: string;
  uf: string;
  vendedor: string;
  plano: string;
  valor: string;
  adesao: string;
  adesionista: string;
  situacao: string;
  emails: string[];
  telefones: string[];
}

function normalizeText(value: unknown): string {
  return String(value || "").trim();
}

function normalizeKey(value: unknown): string {
  return normalizeText(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, " ")
    .toUpperCase();
}

function onlyDigits(value: unknown): string {
  return String(value || "").replace(/\D/g, "");
}

function slugText(value: unknown): string {
  return normalizeKey(value)
    .replace(/[^A-Z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
}

function excelSerialToDate(value: string): Date | null {
  const serial = Number(value);
  if (!Number.isFinite(serial) || serial <= 0) return null;
  const utcDays = Math.floor(serial - 25569);
  return new Date(utcDays * 86400 * 1000);
}

function parseDate(value: string): Date | null {
  const normalized = normalizeText(value);
  if (!normalized) return null;

  const br = normalized.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (br) {
    const [, dd, mm, yyyy] = br;
    const date = new Date(`${yyyy}-${mm}-${dd}T00:00:00`);
    return Number.isNaN(date.getTime()) ? null : date;
  }

  if (/^\d+(\.\d+)?$/.test(normalized)) {
    return excelSerialToDate(normalized);
  }

  const date = new Date(normalized);
  return Number.isNaN(date.getTime()) ? null : date;
}

function parseMoney(value: string): number {
  const normalized = normalizeText(value).replace(/\./g, "").replace(",", ".");
  const amount = Number(normalized);
  return Number.isFinite(amount) ? amount : 0;
}

function inferFormaPagamentoCodigo(source: string): string | null {
  const text = normalizeKey(source);
  if (text.includes("CARTAO")) return "CARTAO";
  if (text.includes("BOLETO")) return "BOLETO";
  if (text.includes("DEBITO")) return "DEBITO";
  if (text.includes("CONSIGN")) return "CONSIGNADO";
  if (text.includes("PIX")) return "PIX";
  return null;
}

export default class ClienteImportacaoXlsService {
  constructor(
    private readonly clienteRepository: ClienteRepository,
    private readonly dependenteRepository: DependenteRepository,
    private readonly importSupportRepository: S4EImportSupportDbRepository
  ) {}

  private async convertIfNeeded(filePath: string, fileName: string): Promise<string> {
    if (fileName.toLowerCase().endsWith(".xlsx")) return filePath;

    if (!fileName.toLowerCase().endsWith(".xls")) {
      throw new AppError("Arquivo invalido. Envie XLS ou XLSX", status.BAD_REQUEST);
    }

    const outputDir = path.dirname(filePath);
    await execFileAsync("libreoffice", ["--headless", "--convert-to", "xlsx", "--outdir", outputDir, filePath], {
      cwd: outputDir,
      timeout: 60000
    });

    return path.join(outputDir, `${path.parse(filePath).name}.xlsx`);
  }

  private async parsePlanilha(filePath: string): Promise<ParsedSheet> {
    const scriptPath = "/var/www/api/api-odonto/scripts/xlsx_to_json.py";
    const { stdout } = await execFileAsync("python3", [scriptPath, filePath], {
      timeout: 60000,
      maxBuffer: 20 * 1024 * 1024
    });
    return JSON.parse(stdout) as ParsedSheet;
  }

  private extractRegistros(rows: string[][], limiteRegistros: number): PlanilhaRegistro[] {
    const headerRow = rows[1] || [];
    const dataRows = rows.slice(2, 2 + limiteRegistros);
    const emailStart = headerRow.findIndex((item) => normalizeKey(item) === "E-MAIL(S)");
    const telefoneStart = headerRow.findIndex((item) => normalizeKey(item) === "TELEFONE(S)");

    return dataRows.map((row) => ({
      codigo: normalizeText(row[0]),
      responsavel: normalizeText(row[1]),
      usuario: normalizeText(row[2]),
      sexo: normalizeText(row[3]),
      nomeMae: normalizeText(row[4]),
      nascimento: normalizeText(row[5]),
      parentesco: normalizeText(row[6]),
      codigoEmpresa: normalizeText(row[7]),
      nomeFantasia: normalizeText(row[8]),
      centroCusto: normalizeText(row[9]),
      cep: normalizeText(row[10]),
      tipoLogradouro: normalizeText(row[11]),
      endereco: normalizeText(row[12]),
      numero: normalizeText(row[13]),
      complemento: normalizeText(row[14]),
      bairro: normalizeText(row[15]),
      municipio: normalizeText(row[16]),
      uf: normalizeText(row[17]),
      vendedor: normalizeText(row[18]),
      plano: normalizeText(row[21]),
      valor: normalizeText(row[22]),
      adesao: normalizeText(row[23]),
      adesionista: normalizeText(row[24]),
      situacao: normalizeText(row[25]) || "ATIVO",
      emails: emailStart >= 0
        ? normalizeText(row[emailStart]).split(",").map((item) => normalizeText(item)).filter(Boolean)
        : [],
      telefones: telefoneStart >= 0
        ? row.slice(telefoneStart).map((item) => normalizeText(item)).filter(Boolean)
        : []
    })).filter((item) => item.codigo && item.usuario);
  }

  private buildClienteCodigoExterno(codigo: string): string {
    return `XLS:${slugText(codigo)}`;
  }

  private buildDependenteCodigoExterno(codigo: string, nome: string): string {
    return `XLS:${slugText(codigo)}:${slugText(nome)}`;
  }


  private listarPlanosUnicos(registros: PlanilhaRegistro[]): Array<{ nome: string; valorTitular: number }> {
    const mapa = new Map<string, { nome: string; valorTitular: number }>();

    registros.forEach((item) => {
      if (!item.plano) {
        return;
      }

      const key = slugText(item.plano);
      const atual = mapa.get(key);
      const valor = parseMoney(item.valor);

      if (!atual) {
        mapa.set(key, {
          nome: item.plano,
          valorTitular: valor
        });
        return;
      }

      if (valor > 0 && valor > atual.valorTitular) {
        atual.valorTitular = valor;
      }
    });

    return [...mapa.values()];
  }

  private async sincronizarPlanosBase(registros: PlanilhaRegistro[]): Promise<number> {
    const planos = this.listarPlanosUnicos(registros);

    for (const plano of planos) {
      await this.importSupportRepository.upsertPlano({
        codigoExterno: `XLS:${slugText(plano.nome)}`,
        nome: plano.nome,
        valorTitular: plano.valorTitular
      });
    }

    return planos.length;
  }

  private mapSexo(raw: string): string | null {
    const text = normalizeKey(raw);
    if (text.startsWith("MASC")) return "MASCULINO";
    if (text.startsWith("FEM")) return "FEMININO";
    return null;
  }

  private async carregarRegistros(input: ImportarClientesXlsInput) {
    if (!input.nomeArquivo || !input.arquivoBase64) {
      throw new AppError("Arquivo XLS/XLSX obrigatorio", status.BAD_REQUEST);
    }

    const limiteRegistros = Math.max(1, Math.min(Number(input.limiteRegistros || 50), 5000));
    const tempDir = await fs.mkdtemp(path.join(os.tmpdir(), "odonto-xls-"));
    const originalPath = path.join(tempDir, input.nomeArquivo);
    const fileBuffer = Buffer.from(
      input.arquivoBase64.includes(",") ? input.arquivoBase64.split(",").pop() || "" : input.arquivoBase64,
      "base64"
    );

    try {
      await fs.writeFile(originalPath, fileBuffer);
      const convertedPath = await this.convertIfNeeded(originalPath, input.nomeArquivo);
      const parsed = await this.parsePlanilha(convertedPath);
      const registros = this.extractRegistros(parsed.rows || [], limiteRegistros);
      return { registros, limiteRegistros };
    } finally {
      await fs.rm(tempDir, { recursive: true, force: true }).catch(() => undefined);
    }
  }

  async preview(input: ImportarClientesXlsInput): Promise<PreviewImportacaoClientesXlsOutput> {
    const { registros, limiteRegistros } = await this.carregarRegistros(input);
    const dedupeArquivo = new Set<string>();
    const itens: PreviewImportacaoClientesXlsItem[] = [];
    let criar = 0;
    let atualizar = 0;
    let ignorar = 0;

    for (const item of registros) {
      const key = `${slugText(item.codigo)}:${slugText(item.usuario)}:${slugText(item.parentesco)}`;
      if (dedupeArquivo.has(key)) {
        ignorar += 1;
        itens.push({
          codigo: item.codigo,
          usuario: item.usuario,
          parentesco: item.parentesco,
          empresa: item.nomeFantasia,
          vendedor: item.vendedor,
          plano: item.plano,
          valor: parseMoney(item.valor),
          acao: "IGNORAR",
          motivo: "Duplicado dentro do arquivo"
        });
        continue;
      }
      dedupeArquivo.add(key);

      const isTitular = normalizeKey(item.parentesco) === "TITULAR";
      const existente = isTitular
        ? await this.clienteRepository.getByCodigoExterno(this.buildClienteCodigoExterno(item.codigo || item.usuario))
        : await this.dependenteRepository.getByCodigoExterno(this.buildDependenteCodigoExterno(item.codigo, item.usuario));

      const acao = existente ? "ATUALIZAR" : "CRIAR";
      if (acao === "CRIAR") criar += 1;
      else atualizar += 1;

      itens.push({
        codigo: item.codigo,
        usuario: item.usuario,
        parentesco: item.parentesco,
        empresa: item.nomeFantasia,
        vendedor: item.vendedor,
        plano: item.plano,
        valor: parseMoney(item.valor),
        acao,
        motivo: existente ? "Registro ja existe e sera atualizado" : "Novo registro"
      });
    }

    return {
      nomeArquivo: input.nomeArquivo,
      registrosLidos: registros.length,
      linhasConsideradas: limiteRegistros,
      criar,
      atualizar,
      ignorar,
      planosIdentificados: this.listarPlanosUnicos(registros).length,
      itens: itens.slice(0, 200)
    };
  }

  async importar(input: ImportarClientesXlsInput): Promise<ImportarClientesXlsOutput> {
    const { registros } = await this.carregarRegistros(input);

    const resultado: ImportarClientesXlsOutput = {
      nomeArquivo: input.nomeArquivo,
      registrosLidos: 0,
      registrosProcessados: 0,
      clientesCriados: 0,
      clientesAtualizados: 0,
      dependentesCriados: 0,
      dependentesAtualizados: 0,
      duplicadosIgnorados: 0,
      planosCatalogados: 0,
      erros: []
    };
    resultado.registrosLidos = registros.length;
    resultado.planosCatalogados = await this.sincronizarPlanosBase(registros);

      const dedupeArquivo = new Set<string>();
      const familias = new Map<string, PlanilhaRegistro[]>();

      for (const item of registros) {
        const key = `${slugText(item.codigo)}:${slugText(item.usuario)}:${slugText(item.parentesco)}`;
        if (dedupeArquivo.has(key)) {
          resultado.duplicadosIgnorados += 1;
          continue;
        }
        dedupeArquivo.add(key);
        const familyKey = item.codigo || item.usuario;
        const rows = familias.get(familyKey) || [];
        rows.push(item);
        familias.set(familyKey, rows);
      }

      for (const rows of familias.values()) {
        const titular = rows.find((item) => normalizeKey(item.parentesco) === "TITULAR") || rows[0];

        try {
          const codigoExterno = this.buildClienteCodigoExterno(titular.codigo || titular.usuario);
          const atual = await this.clienteRepository.getByCodigoExterno(codigoExterno);

          const empresaId = titular.codigoEmpresa
            ? await this.importSupportRepository.upsertEmpresa({
              codigoExterno: titular.codigoEmpresa,
              nomeFantasia: titular.nomeFantasia || `EMPRESA ${titular.codigoEmpresa}`,
              razaoSocial: titular.nomeFantasia || null
            })
            : null;

          let vendedorId: number | null = null;
          if (titular.vendedor) {
            vendedorId = await this.importSupportRepository.getVendedorAtivoIdByNome(titular.vendedor);
            if (!vendedorId) {
              vendedorId = await this.importSupportRepository.upsertVendedor({
                codigoExterno: `XLS:${slugText(titular.vendedor)}`,
                nome: titular.vendedor
              });
            }
          }

          const formaPagamentoCodigo = inferFormaPagamentoCodigo(titular.nomeFantasia);
          const formaPagamentoId = formaPagamentoCodigo
            ? await this.importSupportRepository.getFormaPagamentoIdByCodigo(formaPagamentoCodigo)
            : null;

          const emails = [...new Set(rows.flatMap((item) => item.emails).map((item) => normalizeText(item)).filter(Boolean))];
          const telefones = [...new Set(rows.flatMap((item) => item.telefones).map((item) => normalizeText(item)).filter(Boolean))];

          const cliente = new ClienteEntity({
            id: atual?.props.id,
            codigo_externo: codigoExterno,
            empresa_convenio_id: empresaId,
            vendedor_id: vendedorId,
            forma_pagamento_id: formaPagamentoId,
            nome: titular.usuario,
            cpf: atual?.props.cpf ?? null,
            rg: atual?.props.rg ?? null,
            matricula: null,
            numero_carteira: titular.codigo || atual?.props.numero_carteira || null,
            data_nascimento: parseDate(titular.nascimento) ?? atual?.props.data_nascimento ?? null,
            data_adesao: parseDate(titular.adesao) ?? atual?.props.data_adesao ?? null,
            email_principal: emails[0] || atual?.props.email_principal || null,
            telefone_principal: telefones[0] || atual?.props.telefone_principal || null,
            mensalidade_atual: parseMoney(titular.valor) || Number(atual?.props.mensalidade_atual ?? 0),
            situacao: normalizeKey(titular.situacao || "ATIVO") || "ATIVO",
            observacoes: titular.nomeMae ? `Mae: ${titular.nomeMae}` : atual?.props.observacoes ?? null,
            ativo: normalizeKey(titular.situacao) !== "CANCELADO"
          });

          const persisted = atual?.props.id
            ? await this.clienteRepository.update(Number(atual.props.id), cliente)
            : await this.clienteRepository.insert(cliente);

          if (atual?.props.id) resultado.clientesAtualizados += 1;
          else resultado.clientesCriados += 1;

          const logradouro = [titular.tipoLogradouro, titular.endereco].filter(Boolean).join(" ").trim();
          if (logradouro) {
            await this.importSupportRepository.replaceEnderecoPrincipal({
              clienteId: Number(persisted.props.id),
              cep: onlyDigits(titular.cep) || null,
              logradouro,
              numero: titular.numero || null,
              complemento: titular.complemento || null,
              bairro: titular.bairro || null,
              municipio: titular.municipio || null,
              uf: titular.uf.slice(0, 2).toUpperCase() || null
            });
          }

          const contatos = [
            ...emails.map((valor, index) => ({
              clienteId: Number(persisted.props.id),
              tipoCodigo: "EMAIL",
              valor,
              principal: index === 0
            })),
            ...telefones.map((valor, index) => ({
              clienteId: Number(persisted.props.id),
              tipoCodigo: onlyDigits(valor).length >= 11 ? "CELULAR" : "FIXO",
              valor,
              principal: emails.length === 0 && index === 0
            }))
          ];
          if (contatos.length) {
            await this.importSupportRepository.replaceContatos(Number(persisted.props.id), contatos);
          }

          if (titular.plano) {
            const planoId = await this.importSupportRepository.upsertPlano({
              codigoExterno: `XLS:${slugText(titular.plano)}`,
              nome: titular.plano,
              valorTitular: parseMoney(titular.valor)
            });
            const adesionistaUsuarioId = titular.adesionista
              ? await this.importSupportRepository.getUsuarioAtivoIdByNome(titular.adesionista)
              : null;

            await this.importSupportRepository.upsertClientePlanoAtual({
              clienteId: Number(persisted.props.id),
              planoId,
              dataInicio: parseDate(titular.adesao),
              valorMensal: parseMoney(titular.valor),
              status: titular.situacao || "ATIVO",
              origem: "MIGRACAO",
              adesionistaUsuarioId,
              adesionistaNome: titular.adesionista || null
            });
          }

          for (const row of rows.filter((item) => normalizeKey(item.parentesco) !== "TITULAR")) {
            const codigoDependente = this.buildDependenteCodigoExterno(row.codigo || titular.codigo, row.usuario);
            const depAtual = await this.dependenteRepository.getByCodigoExterno(codigoDependente);
            const planoId = row.plano
              ? await this.importSupportRepository.upsertPlano({
                codigoExterno: `XLS:${slugText(row.plano)}`,
                nome: row.plano,
                valorTitular: parseMoney(row.valor)
              })
              : null;

            const dependente = new DependenteEntity({
              id: depAtual?.props.id,
              cliente_id: Number(persisted.props.id),
              codigo_externo: codigoDependente,
              plano_id: planoId,
              nome: row.usuario,
              cpf: depAtual?.props.cpf ?? null,
              data_nascimento: parseDate(row.nascimento) ?? depAtual?.props.data_nascimento ?? null,
              sexo: this.mapSexo(row.sexo) ?? depAtual?.props.sexo ?? null,
              grau_parentesco: row.parentesco || depAtual?.props.grau_parentesco || null,
              numero_carteira: row.codigo || titular.codigo || null,
              valor_plano: parseMoney(row.valor),
              situacao: normalizeKey(row.situacao || "ATIVO") || "ATIVO",
              observacao: row.nomeMae ? `Mae: ${row.nomeMae}` : depAtual?.props.observacao ?? null,
              ativo: normalizeKey(row.situacao) !== "CANCELADO"
            });

            if (depAtual?.props.id) {
              await this.dependenteRepository.update(Number(depAtual.props.id), dependente);
              resultado.dependentesAtualizados += 1;
            } else {
              await this.dependenteRepository.insert(dependente);
              resultado.dependentesCriados += 1;
            }
          }

          resultado.registrosProcessados += rows.length;
        } catch (error) {
          resultado.erros.push(`${titular.codigo || titular.usuario}: ${error instanceof Error ? error.message : "erro desconhecido"}`);
        }
      }

    return resultado;
  }
}
