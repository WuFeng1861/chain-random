import { Repository } from 'typeorm';
import { ChainData } from './entities/chain-data.entity';
import { CreateChainDataDto } from './dto/create-chain-data.dto';
import { QueryChainDataDto } from './dto/query-chain-data.dto';
export declare class ChainDataService {
    private chainDataRepository;
    private readonly QUERY_PASSWORD;
    constructor(chainDataRepository: Repository<ChainData>);
    create(createChainDataDto: CreateChainDataDto): Promise<ChainData>;
    findAll(queryDto: QueryChainDataDto): Promise<ChainData[]>;
    getStatistics(queryDto: QueryChainDataDto): Promise<{
        totalCount: number;
        totalBalance: number;
    }>;
}
