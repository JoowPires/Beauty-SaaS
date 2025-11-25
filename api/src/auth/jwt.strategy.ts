import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) { // <--- TEM QUE TER O 'export' AQUI
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: 'SEGREDO_SUPER_SECRETO', // Tem que ser igual ao do AuthModule
    });
  }

  async validate(payload: any) {
    return { userId: payload.sub, name: payload.name, salonId: payload.salonId };
  }
}