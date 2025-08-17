import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';

export interface AuthConfig {
  roles?: string[];
  ownership?: string; // Nombre del parámetro en la ruta que debe coincidir con el uid del usuario
}

export const AUTH_CONFIG_KEY = 'auth:config';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const config = this.reflector.get<AuthConfig>(AUTH_CONFIG_KEY, context.getHandler());
    if (!config) return true; // Sin configuración, permitir acceso

    const req = context.switchToHttp().getRequest();
    const user = req.user;
    if (!user) {
      throw new ForbiddenException('User not authenticated');
    }

    const checks: boolean[] = [];

    // Verificar roles
    if (config.roles?.length) {
      const hasRole = config.roles.some((role) => user.roles.includes(role));
      checks.push(hasRole);
    }

    // Verificar propiedad
    if (config.ownership) {
      const paramValue = req.params?.[config.ownership];
      const isOwner = paramValue === user.uid;
      checks.push(isOwner);
    }

    // Permitir si al menos una regla pasa
    if (checks.some(Boolean)) return true;

    throw new ForbiddenException('Insufficient permissions');
  }
}
