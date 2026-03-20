export interface RefreshTokenProps {
  id?: number;
  usuario_id: number;
  token: string;
  expires_at: Date;
  created_at?: Date;
}

export default class RefreshTokenEntity {
  constructor(public readonly props: RefreshTokenProps) {}
}
