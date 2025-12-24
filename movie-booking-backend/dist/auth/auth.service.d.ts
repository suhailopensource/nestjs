import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
export declare class AuthService {
    private readonly usersService;
    private readonly jwtService;
    constructor(usersService: UsersService, jwtService: JwtService);
    register(email: string, password: string): Promise<{
        user: {
            id: string;
            email: string;
            role: "USER" | "ADMIN";
            createdAt: Date;
        };
        accessToken: string;
    }>;
    login(email: string, password: string): Promise<{
        user: {
            id: string;
            email: string;
            role: "USER" | "ADMIN";
            createdAt: Date;
        };
        accessToken: string;
    }>;
    private sign;
}
