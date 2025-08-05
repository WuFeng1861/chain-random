"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const app_module_1 = require("./app.module");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        transform: true,
    }));
    app.enableCors();
    const config = new swagger_1.DocumentBuilder()
        .setTitle('链数据存储API')
        .setDescription('链数据存储后端接口文档')
        .setVersion('1.0')
        .addTag('chain-data', '链数据管理')
        .build();
    const document = swagger_1.SwaggerModule.createDocument(app, config);
    swagger_1.SwaggerModule.setup('api-docs', app, document);
    const PORT = process.env.PORT || 62888;
    await app.listen(process.env.PORT || 62888);
    console.log(`应用程序正在运行: http://localhost:${PORT}`);
    console.log(`API文档地址: http://localhost:${PORT}/api-docs`);
}
bootstrap();
//# sourceMappingURL=main.js.map