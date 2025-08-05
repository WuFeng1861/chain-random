import { ApiResponseDto } from '../dto/api-response.dto';
export declare class ResponseUtil {
    static success<T>(data?: T, message?: string): ApiResponseDto<T>;
    static error(message?: string, code?: number): ApiResponseDto;
    static unauthorized(message?: string): ApiResponseDto;
    static forbidden(message?: string): ApiResponseDto;
    static notFound(message?: string): ApiResponseDto;
    static serverError(message?: string): ApiResponseDto;
}
