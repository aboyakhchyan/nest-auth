import { ISMTP } from "@common/interfaces";
import { isDev } from "@common/utils/is-dev.util";
import { HandlebarsAdapter } from '@nestjs-modules/mailer/dist/adapters/handlebars.adapter';
import { ConfigService } from "@nestjs/config";
import { resolve } from "node:path";

export const getMailerConfig = (configService: ConfigService) => {
    const smtp = configService.getOrThrow<ISMTP>('smtp');

    return {
        transport: {
            host: smtp.host,
            port: smtp.port,
            secure: isDev(configService) ? false : true,
            auth: {
                user: smtp.user,
                pass: smtp.pass
            }
        },
        template: {
            dir: resolve(__dirname, '../mail/templates'),
            adapter: new HandlebarsAdapter(),
            options: {strict: true}
        }
    }
}