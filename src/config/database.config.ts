import { registerAs } from '@nestjs/config';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';

function parseBool(v?: string) {
    if (!v) return false;
    return ['1','true','yes','y','on'].includes(v.toLowerCase());
}

export const getDatabaseConfig = registerAs(
    'database',
    (): TypeOrmModuleOptions => ({
        type: 'postgres',
        host: process.env.DB_HOST || 'localhost',
        port: parseInt(process.env.DB_PORT || '5432', 10),
        username: process.env.DB_USERNAME || 'postgres',
        password: process.env.DB_PASSWORD || '',
        database: process.env.DB_DATABASE || 'db_automation',
        autoLoadEntities: true,
        synchronize: parseBool(process.env.DB_SYNCHRONIZE),
        logging: parseBool(process.env.DB_LOGGING),
        entities: [__dirname + '/../**/*.entity{.ts,.js}'],
        migrations: [__dirname + '/../database/migrations/*{.ts,.js}'],
        ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
    }),
);