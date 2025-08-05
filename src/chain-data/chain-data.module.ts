import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ChainDataService } from './chain-data.service';
import { ChainDataController } from './chain-data.controller';
import { ChainData } from './entities/chain-data.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ChainData])],
  controllers: [ChainDataController],
  providers: [ChainDataService],
})
export class ChainDataModule {}