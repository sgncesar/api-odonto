export interface NotificacaoProps {
  id: number;
  tipo: string;
  titulo: string;
  mensagem: string;
  link?: string | null;
  metaJson?: Record<string, unknown> | null;
  lidaEm?: Date | null;
  createdAt?: Date | null;
}

export default class NotificacaoEntity {
  constructor(public readonly props: NotificacaoProps) {}
}
