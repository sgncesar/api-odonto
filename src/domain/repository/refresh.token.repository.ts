import RefreshTokenEntity from "../entity/refresh.token.entity";

export default interface RefreshTokenRepository {
  getByToken(token: string): Promise<RefreshTokenEntity | null>;
  insert(entity: RefreshTokenEntity): Promise<void>;
  deleteByToken(token: string): Promise<void>;
}
