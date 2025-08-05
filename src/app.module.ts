import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ChainDataModule } from './chain-data/chain-data.module';
import { ChainData } from './chain-data/entities/chain-data.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT) || 3306,
      username: process.env.DB_USERNAME || 'root',
      password: process.env.DB_PASSWORD || '666666',
      database: process.env.DB_DATABASE || 'chain_storage',
      entities: [ChainData],
      synchronize: true, // 生产环境中应该设为false
      logging: false,
    }),
    ChainDataModule,
  ],
})
export class AppModule {}
