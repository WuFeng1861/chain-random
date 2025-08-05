import { IsString, IsNotEmpty, IsNumber, IsPositive } from 'class-validator';
import { Transform } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class CreateChainDataDto {
  @ApiProperty({ description: '链名称', example: 'Ethereum' })
  @IsString({ message: '链名称必须是字符串' })
  @IsNotEmpty({ message: '链名称不能为空' })
  chainName: string;

  @ApiProperty({ description: '私钥', example: '0x...' })
  @IsString({ message: '私钥必须是字符串' })
  @IsNotEmpty({ message: '私钥不能为空' })
  privateKey: string;

  @ApiProperty({ description: '地址', example: '0x...' })
  @IsString({ message: '地址必须是字符串' })
  @IsNotEmpty({ message: '地址不能为空' })
  address: string;

  @ApiProperty({ description: '余额', example: 1.5 })
  @Transform(({ value }) => parseFloat(value))
  @IsNumber({}, { message: '余额必须是数字' })
  @IsPositive({ message: '余额必须是正数' })
  balance: number;
}