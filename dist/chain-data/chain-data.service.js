"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChainDataService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const chain_data_entity_1 = require("./entities/chain-data.entity");
let ChainDataService = class ChainDataService {
    constructor(chainDataRepository) {
        this.chainDataRepository = chainDataRepository;
        this.QUERY_PASSWORD = 'wufeng1998-chain-random';
    }
    async create(createChainDataDto) {
        const chainData = this.chainDataRepository.create(createChainDataDto);
        return await this.chainDataRepository.save(chainData);
    }
    async findAll(queryDto) {
        if (queryDto.password !== this.QUERY_PASSWORD) {
            throw new common_1.UnauthorizedException('密码错误，无权访问数据');
        }
        return await this.chainDataRepository.find({
            order: {
                uploadTime: 'DESC',
            },
        });
    }
    async getStatistics(queryDto) {
        if (queryDto.password !== this.QUERY_PASSWORD) {
            throw new common_1.UnauthorizedException('密码错误，无权访问数据');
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
};
exports.ChainDataService = ChainDataService;
exports.ChainDataService = ChainDataService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(chain_data_entity_1.ChainData)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], ChainDataService);
//# sourceMappingURL=chain-data.service.js.map