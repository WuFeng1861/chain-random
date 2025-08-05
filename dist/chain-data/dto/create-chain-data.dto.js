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
exports.CreateChainDataDto = void 0;
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
const swagger_1 = require("@nestjs/swagger");
class CreateChainDataDto {
}
exports.CreateChainDataDto = CreateChainDataDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: '链名称', example: 'Ethereum' }),
    (0, class_validator_1.IsString)({ message: '链名称必须是字符串' }),
    (0, class_validator_1.IsNotEmpty)({ message: '链名称不能为空' }),
    __metadata("design:type", String)
], CreateChainDataDto.prototype, "chainName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: '私钥', example: '0x...' }),
    (0, class_validator_1.IsString)({ message: '私钥必须是字符串' }),
    (0, class_validator_1.IsNotEmpty)({ message: '私钥不能为空' }),
    __metadata("design:type", String)
], CreateChainDataDto.prototype, "privateKey", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: '地址', example: '0x...' }),
    (0, class_validator_1.IsString)({ message: '地址必须是字符串' }),
    (0, class_validator_1.IsNotEmpty)({ message: '地址不能为空' }),
    __metadata("design:type", String)
], CreateChainDataDto.prototype, "address", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: '余额', example: 1.5 }),
    (0, class_transformer_1.Transform)(({ value }) => parseFloat(value)),
    (0, class_validator_1.IsNumber)({}, { message: '余额必须是数字' }),
    (0, class_validator_1.IsPositive)({ message: '余额必须是正数' }),
    __metadata("design:type", Number)
], CreateChainDataDto.prototype, "balance", void 0);
//# sourceMappingURL=create-chain-data.dto.js.map