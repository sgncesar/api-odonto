import { NotificacaoDTO, NotificacaoPreviewDTO } from "../dtos/notificacao.dto";
import NotificacaoMapper from "../mappers/notificacao.mapper";

export default class NotificacaoService {
  async listarPorUsuario(_usuarioId: number): Promise<NotificacaoDTO[]> {
    return NotificacaoMapper.toDTOList([]);
  }

  async getPreview(usuarioId: number): Promise<NotificacaoPreviewDTO> {
    const items = await this.listarPorUsuario(usuarioId);
    return {
      unreadCount: items.filter((item) => !item.lidaEm).length,
      items: items.slice(0, 10)
    };
  }

  async marcarComoLida(_usuarioId: number, _notificacaoId: number): Promise<void> {
    return;
  }

  async marcarTodasComoLidas(_usuarioId: number): Promise<void> {
    return;
  }

  buildStreamPayload(eventName: string, data: Record<string, unknown>): string {
    return `event: ${eventName}\ndata: ${JSON.stringify(data)}\n\n`;
  }

  buildHeartbeat(): string {
    return `: keepalive ${new Date().toISOString()}\n\n`;
  }
}
