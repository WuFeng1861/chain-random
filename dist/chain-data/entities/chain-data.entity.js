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
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChainData = void 0;
const typeorm_1 = require("typeorm");
const swagger_1 = require("@nestjs/swagger");
let ChainData = class ChainData {
};
exports.ChainData = ChainData;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    (0, swagger_1.ApiProperty)({ description: '主键ID', example: 1 }),
    __metadata("design:type", Number)
], ChainData.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 100, comment: '链名称' }),
    (0, swagger_1.ApiProperty)({ description: '链名称', example: 'Ethereum' }),
    __metadata("design:type", String)
], ChainData.prototype, "chainName", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', comment: '私钥' }),
    (0, swagger_1.ApiProperty)({ description: '私钥', example: '0x...' }),
    __metadata("design:type", String)
], ChainData.prototype, "privateKey", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 100, comment: '地址' }),
    (0, swagger_1.ApiProperty)({ description: '地址', example: '0x...' }),
    __metadata("design:type", String)
], ChainData.prototype, "address", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 18, scale: 8, comment: '余额' }),
    (0, swagger_1.ApiProperty)({ description: '余额', example: '1.5' }),
    __metadata("design:type", Number)
], ChainData.prototype, "balance", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ comment: '上传时间' }),
    (0, swagger_1.ApiProperty)({ description: '上传时间', example: '2024-01-01T00:00:00.000Z' }),
    __metadata("design:type", Date)
], ChainData.prototype, "uploadTime", void 0);
exports.ChainData = ChainData = __decorate([
    (0, typeorm_1.Entity)('chain_data')
], ChainData);
//# sourceMappingURL=chain-data.entity.js.map