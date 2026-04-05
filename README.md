# GAMESHOP

一个游戏商店管理系统，包含完整的CRUD操作

## 技术栈

| 层级   | 技术                                 |
| ------ | ------------------------------------ |
| 前端   | React19+TypeScript+Vite+React Router |
| 后端   | .NET 10 Minimal API                  |
| 数据库 | SQLite                               |

## API接口

| 方法   | 路径                               | 说明                           |
| ------ | ---------------------------------- | ------------------------------ |
| GET    | `/games`or`/games/{id}`or`/genres` | 获取游戏列表/游戏详细/游戏分类 |
| POST   | `/games`                           | 创建游戏                       |
| PUT    | `/games/{id}`                      | 更新游戏                       |
| DELETE | `/games/{id}`                      | 删除游戏                       |

### 快速开始

```bash
#启用后端
cd GameStore.Api
dotnet restore
dotnet run
#启用前端
cd GameShop.Web
npm i
npm run dev
```





