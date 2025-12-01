import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { config } from '../config';

export const AppDataSource = new DataSource({
  type: 'mysql',
  host: config.DB_HOST,
  port: config.DB_PORT,
  username: config.DB_USER,
  password: config.DB_PASSWORD,
  database: config.DB_NAME,
  entities: [config.NODE_ENV === 'development' ? 'src/entities/**/*.ts' : 'dist/entities/**/*.js'],
  migrations: [config.NODE_ENV === 'development' ? 'src/db/migrations/**/*.ts' : 'dist/db/migrations/**/*.js'],
  synchronize: false,
  logging: config.NODE_ENV === 'development',
  migrationsRun: false,
  migrationsTableName: 'migrations_history',
});
