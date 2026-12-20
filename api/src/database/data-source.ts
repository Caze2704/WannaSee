import { DataSource } from "typeorm";
import { config } from 'dotenv'
import { Media } from "./entities/media.entity.js";

config()

export default new DataSource({
    type: 'postgres',
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432'),
    username: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || 'postgres',
    database: process.env.DB_NAME || 'wannasee',
    entities: [Media],
    migrations: ['dist/database/migrations/*.js'],
    synchronize: false
})