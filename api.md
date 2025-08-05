# 链数据存储API接口文档

## 项目介绍

链数据存储后端是一个基于NestJS框架开发的Web API服务，用于存储和管理区块链相关数据。项目使用MySQL作为数据存储，提供链数据的上传和查询功能。

## 技术栈

- **框架**: NestJS
- **数据库**: MySQL
- **ORM**: TypeORM
- **验证**: class-validator
- **文档**: Swagger
- **语言**: TypeScript

## 快速开始

### 环境要求

- Node.js 16+
- MySQL 5.7+
- npm 或 yarn

### 安装运行

```bash
# 安装依赖
npm install

# 配置环境变量
cp .env .env

# 创建数据库
mysql -u root -p < database.sql

# 启动开发服务器
npm run start:dev
```

服务启动后访问地址：
- API服务: http://localhost:62888
- API文档: http://localhost:62888/api-docs

## 统一响应格式

所有API接口都使用统一的响应格式：

```json
{
  "code": 200,
  "message": "操作成功",
  "data": {},
  "timestamp": 1640995200000
}
```

### 响应字段说明

| 字段 | 类型 | 说明 |
|------|------|------|
| code | number | 状态码（200成功，400错误，401未授权，404未找到，500服务器错误） |
| message | string | 响应消息 |
| data | any | 响应数据（可选） |
| timestamp | number | 时间戳 |

## API接口详情

### 1. 上传链数据

**接口地址**: `POST /chain-data/upload`

**接口描述**: 上传区块链数据信息

**请求参数**:

```json
{
  "chainName": "Ethereum",
  "privateKey": "0x1234567890abcdef...",
  "address": "0xabcdef1234567890...",
  "balance": 1.5
}
```

**参数说明**:

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| chainName | string | 是 | 链名称，如：Ethereum、Bitcoin等 |
| privateKey | string | 是 | 私钥字符串 |
| address | string | 是 | 钱包地址 |
| balance | number | 是 | 余额，必须为正数 |

**成功响应**:

```json
{
  "code": 200,
  "message": "链数据上传成功",
  "data": {
    "id": 1,
    "chainName": "Ethereum",
    "privateKey": "0x1234567890abcdef...",
    "address": "0xabcdef1234567890...",
    "balance": 1.5,
    "uploadTime": "2024-01-01T00:00:00.000Z"
  },
  "timestamp": 1640995200000
}
```

**错误响应**:

```json
{
  "code": 400,
  "message": "链名称不能为空",
  "timestamp": 1640995200000
}
```

### 2. 查询所有链数据

**接口地址**: `POST /chain-data/query`

**接口描述**: 查询所有已上传的链数据，需要提供正确的查询密码

**请求参数**:

```json
{
  "password": "wufeng1998-chain-random"
}
```

**参数说明**:

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| password | string | 是 | 查询密码：wufeng1998-chain-random |

**成功响应**:

```json
{
  "code": 200,
  "message": "查询成功",
  "data": [
    {
      "id": 1,
      "chainName": "Ethereum",
      "privateKey": "0x1234567890abcdef...",
      "address": "0xabcdef1234567890...",
      "balance": 1.5,
      "uploadTime": "2024-01-01T00:00:00.000Z"
    },
    {
      "id": 2,
      "chainName": "Bitcoin",
      "privateKey": "L1234567890abcdef...",
      "address": "1BvBMSEYstWetqTFn5Au4m4GFg7xJaNVN2",
      "balance": 0.05,
      "uploadTime": "2024-01-01T01:00:00.000Z"
    }
  ],
  "timestamp": 1640995200000
}
```

**错误响应**:

```json
{
  "code": 401,
  "message": "密码错误，无权访问数据",
  "timestamp": 1640995200000
}
```

### 3. 获取统计信息

**接口地址**: `POST /chain-data/statistics`

**接口描述**: 获取链数据的统计信息，包括总数量和总余额

**请求参数**:

```json
{
  "password": "wufeng1998-chain-random"
}
```

**参数说明**:

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| password | string | 是 | 查询密码：wufeng1998-chain-random |

**成功响应**:

```json
{
  "code": 200,
  "message": "统计信息获取成功",
  "data": {
    "totalCount": 10,
    "totalBalance": 15.75
  },
  "timestamp": 1640995200000
}
```

## 状态码说明

| 状态码 | 说明 |
|--------|------|
| 200 | 请求成功 |
| 400 | 请求参数错误 |
| 401 | 未授权访问（密码错误） |
| 403 | 访问被拒绝 |
| 404 | 资源未找到 |
| 500 | 服务器内部错误 |

## 数据库表结构

### chain_data 表

| 字段名 | 数据类型 | 说明 | 备注 |
|--------|----------|------|------|
| id | int | 主键ID | 自增 |
| chainName | varchar(100) | 链名称 | 非空 |
| privateKey | text | 私钥 | 非空 |
| address | varchar(100) | 地址 | 非空 |
| balance | decimal(18,8) | 余额 | 非空，最多18位数字，8位小数 |
| uploadTime | datetime | 上传时间 | 自动生成 |

## 安全说明

1. **密码保护**: 查询接口需要正确的密码才能访问数据
2. **参数验证**: 所有输入参数都经过严格验证
3. **错误处理**: 统一的错误处理和响应格式
4. **数据完整性**: 使用TypeORM确保数据库操作的安全性

## 开发说明

### 项目结构

```
src/
├── common/              # 公共模块
│   ├── dto/            # 数据传输对象
│   ├── interfaces/     # 接口定义
│   └── utils/          # 工具类
├── chain-data/         # 链数据模块
│   ├── dto/           # DTO
│   ├── entities/      # 实体类
│   ├── chain-data.controller.ts
│   ├── chain-data.service.ts
│   └── chain-data.module.ts
├── app.module.ts       # 应用主模块
└── main.ts            # 应用入口
```

### 环境配置

复制 `.env.example` 为 `.env` 并配置相应的数据库连接信息：

```env
DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=your_password
DB_DATABASE=chain_storage
PORT=62888
```

### 开发命令

```bash
# 开发模式启动
npm run start:dev

# 构建项目
npm run build

# 生产模式启动
npm run start:prod

# 运行测试
npm run test
```

## 联系方式

如有问题请联系开发团队或查看项目文档。
