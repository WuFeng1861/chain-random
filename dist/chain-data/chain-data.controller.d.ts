import { ChainDataService } from './chain-data.service';
import { CreateChainDataDto } from './dto/create-chain-data.dto';
import { QueryChainDataDto } from './dto/query-chain-data.dto';
import { ApiResponseDto } from '../common/dto/api-response.dto';
import { ChainData } from './entities/chain-data.entity';
export declare class ChainDataController {
    private readonly chainDataService;
    constructor(chainDataService: ChainDataService);
    create(createChainDataDto: CreateChainDataDto): Promise<ApiResponseDto<ChainData>>;
    findAll(queryDto: QueryChainDataDto): Promise<ApiResponseDto<ChainData[]>>;
    getStatistics(queryDto: QueryChainDataDto): Promise<ApiResponseDto<{
        totalCount: number;
        totalBalance: number;
    }>>;
}
