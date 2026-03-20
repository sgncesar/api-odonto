export type DetalheVariantPreferencia = "PROFESSIONAL" | "OPERATIONAL";

export interface UsuarioPreferenciaProps {
  usuarioId: number;
  detalheVariantPreferencia: DetalheVariantPreferencia;
  createdAt?: Date | null;
  updatedAt?: Date | null;
}

export default class UsuarioPreferenciaEntity {
  constructor(public readonly props: UsuarioPreferenciaProps) {}
}
