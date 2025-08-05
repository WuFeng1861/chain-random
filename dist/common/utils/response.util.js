"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResponseUtil = void 0;
const api_response_dto_1 = require("../dto/api-response.dto");
class ResponseUtil {
    static success(data, message = '操作成功') {
        return new api_response_dto_1.ApiResponseDto(200, message, data);
    }
    static error(message = '操作失败', code = 400) {
        return new api_response_dto_1.ApiResponseDto(code, message);
    }
    static unauthorized(message = '未授权访问') {
        return new api_response_dto_1.ApiResponseDto(401, message);
    }
    static forbidden(message = '访问被拒绝') {
        return new api_response_dto_1.ApiResponseDto(403, message);
    }
    static notFound(message = '资源未找到') {
        return new api_response_dto_1.ApiResponseDto(404, message);
    }
    static serverError(message = '服务器内部错误') {
        return new api_response_dto_1.ApiResponseDto(500, message);
    }
}
exports.ResponseUtil = ResponseUtil;
//# sourceMappingURL=response.util.js.map