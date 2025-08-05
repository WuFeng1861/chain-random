import { Controller, Get, Post, Body, HttpException, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBody } from '@nestjs/swagger';
import { ChainDataService } from './chain-data.service';
import { CreateChainDataDto } from './dto/create-chain-data.dto';
import { QueryChainDataDto } from './dto/query-chain-data.dto';
import { ResponseUtil } from '../common/utils/response.util';
import { ApiResponseDto } from '../common/dto/api-response.dto';
import { ChainData } from './entities/chain-data.entity';

@ApiTags('chain-data')
@Controller('chain-data')
export class ChainDataController {
  constructor(private readonly chainDataService: ChainDataService) {}

  @Post('upload')
  @ApiOperation({ summary: '上传链数据' })
  @ApiBody({ type: CreateChainDataDto })
  @ApiResponse({ 
    status: 200, 
    description: '上传成功',
    type: ApiResponseDto<ChainData>
  })
  @ApiResponse({ 
    status: 400, 
    description: '请求参数错误',
    type: ApiResponseDto
  })
  async create(@Body() createChainDataDto: CreateChainDataDto) {
    try {
      const result = await this.chainDataService.create(createChainDataDto);
      return ResponseUtil.success(result, '链数据上传成功');
    } catch (error) {
      throw new HttpException(
        ResponseUtil.error(error.message || '上传失败'), 
        HttpStatus.BAD_REQUEST
      );
    }
  }

  @Post('query')
  @ApiOperation({ summary: '查询所有链数据' })
  @ApiBody({ type: QueryChainDataDto })
  @ApiResponse({ 
    status: 200, 
    description: '查询成功',
    type: ApiResponseDto<ChainData[]>
  })
  @ApiResponse({ 
    status: 401, 
    description: '密码错误',
    type: ApiResponseDto
  })
  async findAll(@Body() queryDto: QueryChainDataDto) {
    try {
      const result = await this.chainDataService.findAll(queryDto);
      return ResponseUtil.success(result, '查询成功');
    } catch (error) {
      if (error.status === 401) {
        throw new HttpException(
          ResponseUtil.unauthorized(error.message),
          HttpStatus.UNAUTHORIZED
        );
      }
      throw new HttpException(
        ResponseUtil.error(error.message || '查询失败'),
        HttpStatus.BAD_REQUEST
      );
    }
  }

  @Post('statistics')
  @ApiOperation({ summary: '获取链数据统计信息' })
  @ApiBody({ type: QueryChainDataDto })
  @ApiResponse({ 
    status: 200, 
    description: '统计信息获取成功',
    type: ApiResponseDto
  })
  @ApiResponse({ 
    status: 401, 
    description: '密码错误',
    type: ApiResponseDto
  })
  async getStatistics(@Body() queryDto: QueryChainDataDto) {
    try {
      const result = await this.chainDataService.getStatistics(queryDto);
      return ResponseUtil.success(result, '统计信息获取成功');
    } catch (error) {
      if (error.status === 401) {
        throw new HttpException(
          ResponseUtil.unauthorized(error.message),
          HttpStatus.UNAUTHORIZED
        );
      }
      throw new HttpException(
        ResponseUtil.error(error.message || '获取统计信息失败'),
        HttpStatus.BAD_REQUEST
      );
    }
  }
}