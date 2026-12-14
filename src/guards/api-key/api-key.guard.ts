import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Observable } from 'rxjs';

@Injectable()
export class ApiKeyGuard implements CanActivate {
  constructor(private configService: ConfigService) {}
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const request = context.switchToHttp().getRequest();
    const head = request.headers['x-api-key'];
    const key = this.configService.get<string>('API_KEY');

    if(!key || head !== key){
      throw new UnauthorizedException('Invalid API key');
    }

    return true;
  }
}
