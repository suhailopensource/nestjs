import { ConfigService } from '@nestjs/config';
import type { AppConfig } from '../config/app-config.type';
export type JwtPayload = {
    sub: string;
    email: string;
    role: 'USER' | 'ADMIN';
};
declare const JwtStrategy_base: new (...args: any) => any;
export declare class JwtStrategy extends JwtStrategy_base {
    constructor(config: ConfigService<AppConfig>);
    validate(payload: JwtPayload): {
        userId: string;
        email: string;
        role: "USER" | "ADMIN";
    };
}
export {};
