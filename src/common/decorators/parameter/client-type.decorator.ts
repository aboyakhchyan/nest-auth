import { ClientType as ClientTypeEnum } from "@common/enums";
import { createParamDecorator, ExecutionContext } from "@nestjs/common";

export const ClientType = createParamDecorator(
    (data: unknown, ctx: ExecutionContext): ClientTypeEnum => {
        const req = ctx.switchToHttp().getRequest();

        const clientType = req.headers['x-client-type'] ?? 'web';

        return clientType;
    }
)