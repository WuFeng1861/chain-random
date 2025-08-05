import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // 全局验证管道
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    transform: true,
  }));

  // 启用CORS
  app.enableCors();

  // Swagger文档配置
  const config = new DocumentBuilder()
    .setTitle('链数据存储API')
    .setDescription('链数据存储后端接口文档')
    .setVersion('1.0')
    .addTag('chain-data', '链数据管理')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api-docs', app, document);
  const PORT = process.env.PORT || 62888;
  await app.listen(process.env.PORT || 62888);
  console.log(`应用程序正在运行: http://localhost:${PORT}`);
  console.log(`API文档地址: http://localhost:${PORT}/api-docs`);
}
bootstrap();
