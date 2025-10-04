import { Roles } from "@common/decorators/method/roles.decorator";
import { CanActivate, ExecutionContext } from "@nestjs/common";
import { Reflector } from "@nestjs/core";

export class RolesGuard implements CanActivate {
    constructor(private readonly reflector: Reflector) {}

    canActivate(ctx: ExecutionContext): boolean  {
        const roles = this.reflector.get(Roles, ctx.getHandler());

        if(!roles) {
            return true;
        }

        const req = ctx.switchToHttp().getRequest();
        const user = req.user;
        
        return user.roles.some(role => roles.includes(role))
    }
}