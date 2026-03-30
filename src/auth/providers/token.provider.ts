import { Inject } from '@nestjs/common';
import type { ConfigType } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import jwtConfig from 'src/config/jwt.config';

export class TokenProvider {
  constructor(
    @Inject(jwtConfig.KEY)
    private readonly jwtConfigurtion: ConfigType<typeof jwtConfig>,
    private readonly jwtService: JwtService,
  ) {}

  /////////////////////////////////////////
  ////////////////////////////
  /////// generate token
  public async generateToken(userId: string, email: string) {
    const token = await this.jwtService.signAsync(
      {
        id: userId,
        email,
      },
      {
        secret: this.jwtConfigurtion.secret,
        audience: this.jwtConfigurtion.audience,
        issuer: this.jwtConfigurtion.issuer,
        expiresIn: this.jwtConfigurtion.expiresIn,
      },
    );

    return token;
  }
}
