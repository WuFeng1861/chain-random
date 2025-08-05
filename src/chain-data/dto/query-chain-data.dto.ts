import { IsString, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class QueryChainDataDto {
  @ApiProperty({ 
    description: '查询密码', 
    example: 'wufeng1998-chain-random',
    required: true 
  })
  @IsString({ message: '密码必须是字符串' })
  @IsNotEmpty({ message: '密码不能为空' })
  password: string;
}