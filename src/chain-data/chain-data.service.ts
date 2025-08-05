import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ChainData } from './entities/chain-data.entity';
import { CreateChainDataDto } from './dto/create-chain-data.dto';
import { QueryChainDataDto } from './dto/query-chain-data.dto';

@Injectable()
export class ChainDataService {
  private readonly QUERY_PASSWORD = 'wufeng1998-chain-random';

  constructor(
    @InjectRepository(ChainData)
    private chainDataRepository: Repository<ChainData>,
  ) {}

  async create(createChainDataDto: CreateChainDataDto): Promise<ChainData> {
    const chainData = this.chainDataRepository.create(createChainDataDto);
    return await this.chainDataRepository.save(chainData);
  }

  async findAll(queryDto: QueryChainDataDto): Promise<ChainData[]> {
    // 验证密码
    if (queryDto.password !== this.QUERY_PASSWORD) {
      throw new UnauthorizedException('密码错误，无权访问数据');
    }

    return await this.chainDataRepository.find({
      order: {
        uploadTime: 'DESC',
      },
    });
  }

  async getStatistics(queryDto: QueryChainDataDto) {
    // 验证密码
    if (queryDto.password !== this.QUERY_PASSWORD) {
      throw new UnauthorizedException('密码错误，无权访问数据');
    }

    const totalCount = await this.chainDataRepository.count();
    const totalBalance = await this.chainDataRepository
      .createQueryBuilder('chainData')
      .select('SUM(chainData.balance)', 'sum')
      .getRawOne();

    return {
      totalCount,
      totalBalance: parseFloat(totalBalance.sum) || 0,
    };
  }
}