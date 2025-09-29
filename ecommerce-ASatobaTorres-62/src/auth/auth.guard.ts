import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Observable } from 'rxjs';
import { Role } from 'src/roles.enum';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly jwtService: JwtService) {}
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const request = context.switchToHttp().getRequest();

    const authorization = request.headers.authorization;

    if (!authorization) return false;

    const token = authorization.split(' ')[1]; // [Bearer, token]

    if (!token) return false;

    const secret = process.env.JWT_SECRET;

    try {
      const user = this.jwtService.verify(token as string, { secret }); // payload = {objeto}

      user.roles = user.isAdmin ? [Role.Admin] : [Role.User];

      request.user = user;
      // factor de conversion
      user.exp = new Date(user.exp * 1000);
      user.iat = new Date(user.iat * 1000);

      request.user = user;

      return true;
    } catch (error) {
      console.log('error de validacion del token', error);
      return false;
    }
    // return true;
  }
}
