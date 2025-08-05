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
exports.ChainDataController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const chain_data_service_1 = require("./chain-data.service");
const create_chain_data_dto_1 = require("./dto/create-chain-data.dto");
const query_chain_data_dto_1 = require("./dto/query-chain-data.dto");
const response_util_1 = require("../common/utils/response.util");
const api_response_dto_1 = require("../common/dto/api-response.dto");
let ChainDataController = class ChainDataController {
    constructor(chainDataService) {
        this.chainDataService = chainDataService;
    }
    async create(createChainDataDto) {
        try {
            const result = await this.chainDataService.create(createChainDataDto);
            return response_util_1.ResponseUtil.success(result, '链数据上传成功');
        }
        catch (error) {
            throw new common_1.HttpException(response_util_1.ResponseUtil.error(error.message || '上传失败'), common_1.HttpStatus.BAD_REQUEST);
        }
    }
    async findAll(queryDto) {
        try {
            const result = await this.chainDataService.findAll(queryDto);
            return response_util_1.ResponseUtil.success(result, '查询成功');
        }
        catch (error) {
            if (error.status === 401) {
                throw new common_1.HttpException(response_util_1.ResponseUtil.unauthorized(error.message), common_1.HttpStatus.UNAUTHORIZED);
            }
            throw new common_1.HttpException(response_util_1.ResponseUtil.error(error.message || '查询失败'), common_1.HttpStatus.BAD_REQUEST);
        }
    }
    async getStatistics(queryDto) {
        try {
            const result = await this.chainDataService.getStatistics(queryDto);
            return response_util_1.ResponseUtil.success(result, '统计信息获取成功');
        }
        catch (error) {
            if (error.status === 401) {
                throw new common_1.HttpException(response_util_1.ResponseUtil.unauthorized(error.message), common_1.HttpStatus.UNAUTHORIZED);
            }
            throw new common_1.HttpException(response_util_1.ResponseUtil.error(error.message || '获取统计信息失败'), common_1.HttpStatus.BAD_REQUEST);
        }
    }
};
exports.ChainDataController = ChainDataController;
__decorate([
    (0, common_1.Post)('upload'),
    (0, swagger_1.ApiOperation)({ summary: '上传链数据' }),
    (0, swagger_1.ApiBody)({ type: create_chain_data_dto_1.CreateChainDataDto }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: '上传成功',
        type: (api_response_dto_1.ApiResponseDto)
    }),
    (0, swagger_1.ApiResponse)({
        status: 400,
        description: '请求参数错误',
        type: api_response_dto_1.ApiResponseDto
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_chain_data_dto_1.CreateChainDataDto]),
    __metadata("design:returntype", Promise)
], ChainDataController.prototype, "create", null);
__decorate([
    (0, common_1.Post)('query'),
    (0, swagger_1.ApiOperation)({ summary: '查询所有链数据' }),
    (0, swagger_1.ApiBody)({ type: query_chain_data_dto_1.QueryChainDataDto }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: '查询成功',
        type: (api_response_dto_1.ApiResponseDto)
    }),
    (0, swagger_1.ApiResponse)({
        status: 401,
        description: '密码错误',
        type: api_response_dto_1.ApiResponseDto
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_chain_data_dto_1.QueryChainDataDto]),
    __metadata("design:returntype", Promise)
], ChainDataController.prototype, "findAll", null);
__decorate([
    (0, common_1.Post)('statistics'),
    (0, swagger_1.ApiOperation)({ summary: '获取链数据统计信息' }),
    (0, swagger_1.ApiBody)({ type: query_chain_data_dto_1.QueryChainDataDto }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: '统计信息获取成功',
        type: api_response_dto_1.ApiResponseDto
    }),
    (0, swagger_1.ApiResponse)({
        status: 401,
        description: '密码错误',
        type: api_response_dto_1.ApiResponseDto
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_chain_data_dto_1.QueryChainDataDto]),
    __metadata("design:returntype", Promise)
], ChainDataController.prototype, "getStatistics", null);
exports.ChainDataController = ChainDataController = __decorate([
    (0, swagger_1.ApiTags)('chain-data'),
    (0, common_1.Controller)('chain-data'),
    __metadata("design:paramtypes", [chain_data_service_1.ChainDataService])
], ChainDataController);
//# sourceMappingURL=chain-data.controller.js.map