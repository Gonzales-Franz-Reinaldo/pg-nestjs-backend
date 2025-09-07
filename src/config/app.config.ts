import { registerAs } from '@nestjs/config';

export const getAppConfig = registerAs('app', () => ({
    port: parseInt(process.env.APP_PORT, 10) || 3000,
    globalPrefix: process.env.GLOBAL_PREFIX || 'api',
    nodeEnv: process.env.NODE_ENV || 'development',
    jwtSecret: process.env.JWT_SECRET,
    jwtExpiresIn: process.env.JWT_EXPIRES_IN || '1d',
    jwtRefreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
    corsOrigin: process.env.CORS_ORIGIN?.split(',') || ['*'],
}));