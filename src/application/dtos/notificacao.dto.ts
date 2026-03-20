export interface NotificacaoDTO {
  id: number;
  tipo: string;
  titulo: string;
  mensagem: string;
  link: string | null;
  metaJson: Record<string, unknown> | null;
  lidaEm: string | null;
  createdAt: string | null;
}

export interface NotificacaoPreviewDTO {
  unreadCount: number;
  items: NotificacaoDTO[];
}
