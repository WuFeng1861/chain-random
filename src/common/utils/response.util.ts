import { ApiResponseDto } from '../dto/api-response.dto';

export class ResponseUtil {
  static success<T>(data?: T, message: string = '操作成功'): ApiResponseDto<T> {
    return new ApiResponseDto(200, message, data);
  }

  static error(message: string = '操作失败', code: number = 400): ApiResponseDto {
    return new ApiResponseDto(code, message);
  }

  static unauthorized(message: string = '未授权访问'): ApiResponseDto {
    return new ApiResponseDto(401, message);
  }

  static forbidden(message: string = '访问被拒绝'): ApiResponseDto {
    return new ApiResponseDto(403, message);
  }

  static notFound(message: string = '资源未找到'): ApiResponseDto {
    return new ApiResponseDto(404, message);
  }

  static serverError(message: string = '服务器内部错误'): ApiResponseDto {
    return new ApiResponseDto(500, message);
  }
}