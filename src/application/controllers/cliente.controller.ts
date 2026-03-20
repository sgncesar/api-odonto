import { Request, Response } from "express";
import * as status from "../../constraints/http.status";
import ClienteDetalheMapper from "../mappers/cliente.detalhe.mapper";
import ClienteMapper from "../mappers/cliente.mapper";
import ClienteService from "../services/cliente.service";

export default class ClienteController {
  constructor(private readonly clienteService: ClienteService) {}

  listar = async (req: Request, res: Response) => {
    const clientes = await this.clienteService.listar({
      q: req.query.q ? String(req.query.q) : undefined,
      vendedorId: req.query.vendedorId ? Number(req.query.vendedorId) : undefined,
      empresaConvenioId: req.query.empresaConvenioId ? Number(req.query.empresaConvenioId) : undefined,
      reparticaoId: req.query.reparticaoId ? Number(req.query.reparticaoId) : undefined,
      formaPagamentoId: req.query.formaPagamentoId ? Number(req.query.formaPagamentoId) : undefined,
      semVendedor: req.query.semVendedor !== undefined ? String(req.query.semVendedor) === "true" : undefined,
      situacao: req.query.situacao ? String(req.query.situacao) : undefined,
      ativo: req.query.ativo !== undefined ? String(req.query.ativo) === "true" : undefined
    });

    return res.status(status.OK).json(ClienteMapper.toOutputList(clientes));
  };

  buscarPorId = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const cliente = await this.clienteService.buscarPorId(id);
    return res.status(status.OK).json(ClienteMapper.toOutput(cliente));
  };

  buscarDetalhePorId = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const detalhe = await this.clienteService.buscarDetalhePorId(id);
    return res.status(status.OK).json(ClienteDetalheMapper.toOutput(detalhe));
  };

  criarPagamento = async (req: Request, res: Response) => {
    const clienteId = Number(req.params.id);
    const item = await this.clienteService.criarPagamento(clienteId, req.body);
    return res.status(status.CREATED).json(item);
  };

  criarTratamento = async (req: Request, res: Response) => {
    const clienteId = Number(req.params.id);
    const item = await this.clienteService.criarTratamento(clienteId, req.body);
    return res.status(status.CREATED).json(item);
  };

  criar = async (req: Request, res: Response) => {
    const cliente = await this.clienteService.criar(req.body);
    return res.status(status.CREATED).json(ClienteMapper.toOutput(cliente));
  };

  atualizar = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const cliente = await this.clienteService.atualizar(id, req.body);
    return res.status(status.OK).json(ClienteMapper.toOutput(cliente));
  };

  inativar = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    await this.clienteService.inativar(id);
    return res.status(status.NO_CONTENT).send();
  };
}
