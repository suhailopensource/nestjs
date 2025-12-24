import { User } from '../database/models';
export declare class UsersService {
    private readonly userModel;
    constructor(userModel: typeof User);
    create(email: string, password: string): Promise<User>;
    findByEmail(email: string): Promise<User | null>;
    findById(id: string): Promise<User | null>;
    sanitize(user: User): {
        id: string;
        email: string;
        role: "USER" | "ADMIN";
        createdAt: Date;
    };
}
