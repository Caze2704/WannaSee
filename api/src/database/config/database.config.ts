import { Injectable } from "@nestjs/common";
import { TypeOrmOptionsFactory, TypeOrmModuleOptions } from "@nestjs/typeorm";
import { ConfigService } from "@nestjs/config";

@Injectable()
export class DatabaseConfig implements TypeOrmOptionsFactory {
    constructor(private readonly configService: ConfigService) {}

    createTypeOrmOptions(): TypeOrmModuleOptions {
        return {
            type: 'postgres',
            host: this.configService.get<string>('DB_HOST'),
            port: this.configService.get<number>('DB_PORT'),
            username: this.configService.get<string>('DB_USER'),
            database: this.configService.get<string>('DB_NAME'),
            password: this.configService.get<string>('DB_PASSWORD'),

            autoLoadEntities: true,
            synchronize: true // desabilitar caso vá para produção
        }
    }
}