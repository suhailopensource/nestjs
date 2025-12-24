"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.configuration = void 0;
function required(name) {
    const value = process.env[name];
    if (!value) {
        throw new Error(`Missing required env var: ${name}`);
    }
    return value;
}
function asInt(name, fallback) {
    const raw = process.env[name];
    if (!raw) {
        if (fallback === undefined)
            throw new Error(`Missing required env var: ${name}`);
        return fallback;
    }
    const parsed = Number(raw);
    if (!Number.isFinite(parsed)) {
        throw new Error(`Invalid number for env var ${name}: ${raw}`);
    }
    return parsed;
}
const configuration = () => ({
    nodeEnv: process.env.NODE_ENV ?? 'development',
    port: asInt('PORT', 3000),
    db: {
        host: required('DB_HOST'),
        port: asInt('DB_PORT', 5432),
        user: required('DB_USER'),
        password: required('DB_PASSWORD'),
        name: required('DB_NAME'),
    },
    jwt: {
        secret: required('JWT_SECRET'),
        expiresIn: process.env.JWT_EXPIRES_IN ?? '1d',
    },
    redis: {
        host: required('REDIS_HOST'),
        port: asInt('REDIS_PORT', 6379),
    },
    booking: {
        holdMinutes: asInt('BOOKING_HOLD_MINUTES', 10),
    },
});
exports.configuration = configuration;
//# sourceMappingURL=configuration.js.map