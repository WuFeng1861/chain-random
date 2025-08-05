# 链数据存储后端

基于NestJS和MySQL的链数据存储后端服务。

## 功能特性

- 🚀 基于NestJS框架开发
- 🗄️ 使用MySQL数据库存储
- 📝 TypeORM数据库ORM
- 🔒 密码保护的查询接口
- 📊 统一的API响应格式
- 📖 完整的Swagger API文档
- ✅ 参数验证和错误处理

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置数据库

```bash
# 复制环境变量模板
cp .env .env

# 编辑 .env 文件，配置数据库连接信息
```

### 3. 创建数据库

```bash
# 在MySQL中执行
mysql -u root -p < database.sql
```

### 4. 启动应用

```bash
# 开发模式
npm run start:dev

# 生产模式
npm run build
npm run start:prod
```

## 访问地址

- API服务: http://localhost:3000
- API文档: http://localhost:3000/api-docs

## API接口

### 上传链数据
- **POST** `/chain-data/upload`
- 上传链名称、私钥、地址、余额等信息

### 查询所有数据
- **POST** `/chain-data/query`
- 需要密码：`wufeng1998-chain-random`

### 获取统计信息
- **POST** `/chain-data/statistics`
- 需要密码：`wufeng1998-chain-random`

详细API文档请查看 [api.md](./api.md) 文件。

## 技术栈

- NestJS - Node.js框架
- TypeORM - 数据库ORM
- MySQL - 数据库
- Swagger - API文档
- TypeScript - 编程语言

## 项目结构

```
src/
├── common/              # 公共模块
├── chain-data/         # 链数据模块
├── app.module.ts       # 应用主模块
└── main.ts            # 应用入口
```

## 开发命令

```bash
npm run start:dev      # 开发模式
npm run build         # 构建项目
npm run start:prod    # 生产模式
npm run test          # 运行测试
```
