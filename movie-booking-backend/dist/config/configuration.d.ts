export declare const configuration: () => {
    nodeEnv: string;
    port: number;
    db: {
        host: string;
        port: number;
        user: string;
        password: string;
        name: string;
    };
    jwt: {
        secret: string;
        expiresIn: string;
    };
    redis: {
        host: string;
        port: number;
    };
    booking: {
        holdMinutes: number;
    };
};
