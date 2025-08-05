export declare class ApiResponseDto<T = any> {
    code: number;
    message: string;
    data?: T;
    timestamp: number;
    constructor(code: number, message: string, data?: T);
}
