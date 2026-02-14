# 📱 内容管理平台

一个功能完整的分类内容管理系统，支持图文混编编辑和前端展示。

## ✨ 功能特点

### 📂 分类管理
- ✅ 创建分类（名称、编码、备注）
- ✅ 编辑分类信息
- ✅ 删除分类（带确认提示）
- ✅ 编码唯一性校验

### 📝 图文混编编辑器
- ✅ 上传图片（支持 JPG、PNG、GIF、WebP 等）
- ✅ 添加文字内容
- ✅ 内容块排序（上移/下移）
- ✅ 删除内容块
- ✅ 二次编辑已保存的内容
- ✅ 图片无缝显示，特别适合手机端

### 🖼️ 前端展示
- ✅ 分类列表展示
- ✅ 点击查看详细内容
- ✅ 图片无缝连接显示
- ✅ 响应式设计，适配移动端和桌面端
- ✅ 流畅的浏览体验

## 🛠️ 技术栈

### 核心框架
- **Next.js 16** - React 框架（App Router）
- **TypeScript 5** - 类型安全
- **Tailwind CSS 4** - 样式框架
- **shadcn/ui** - UI 组件库

### 数据库
- **Prisma ORM** - 数据库操作
- **SQLite** - 轻量级数据库

### 其他工具
- **Lucide React** - 图标库
- **Framer Motion** - 动画库
- **React Hook Form** - 表单管理

## 🚀 快速开始

### 环境要求
- Node.js 18+ 或 Bun 1.0+
- Windows 11 / macOS / Linux

### 安装步骤

1. **克隆项目**
```bash
git clone <你的仓库地址>
cd <项目目录>
```

2. **安装依赖**
```bash
# 使用 Bun (推荐)
bun install

# 或使用 npm
npm install

# 或使用 pnpm
pnpm install
```

3. **配置环境变量**
```bash
# 复制环境变量示例文件
cp .env.example .env

# 编辑 .env 文件，配置数据库路径
# Windows: DATABASE_URL=file:./db/custom.db
# Linux/Mac: DATABASE_URL=file:./db/custom.db
```

4. **初始化数据库**
```bash
# 推送数据库 Schema
bun run db:push

# 或使用 npm
npm run db:push
```

5. **启动开发服务器**
```bash
# 使用 Bun
bun run dev

# 或使用 npm
npm run dev
```

6. **访问应用**
打开浏览器访问：http://localhost:3000

## 📦 构建和部署

### 本地构建
```bash
# 构建生产版本
bun run build

# 启动生产服务器
bun start
```

### 部署到 Vercel（推荐）

1. **准备项目**
   - 确保代码已推送到 GitHub
   - 项目包含完整的 `package.json`

2. **连接 Vercel**
   - 访问 [vercel.com](https://vercel.com)
   - 使用 GitHub 账号登录
   - 点击 "Add New Project"

3. **导入项目**
   - 选择你的 GitHub 仓库
   - Vercel 会自动检测 Next.js 项目

4. **配置环境变量**
   - 在 Vercel 项目设置中添加环境变量
   - 添加 `DATABASE_URL`（Vercel 部署时会提示）

5. **部署**
   - 点击 "Deploy" 按钮
   - 等待部署完成（通常 1-2 分钟）

6. **获取数据库**
   - Vercel 部署完成后，需要配置生产数据库
   - 可以使用 Vercel Postgres 或其他托管数据库

### 部署到其他平台

项目支持部署到任何支持 Node.js 的平台：
- **Netlify**：支持 Next.js
- **Railway**：一键部署
- **Render**：免费层可用
- **自托管服务器**：使用 Docker 或 PM2

## 📁 项目结构

```
my-project/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── api/               # API 路由
│   │   │   ├── categories/    # 分类 API
│   │   │   └── upload/        # 文件上传 API
│   │   └── page.tsx           # 主页面
│   ├── components/            # React 组件
│   │   └── ui/               # shadcn/ui 组件
│   └── lib/                  # 工具函数
│       └── db.ts             # Prisma 客户端
├── prisma/
│   └── schema.prisma         # 数据库 Schema
├── public/
│   └── uploads/              # 上传的图片（开发环境）
├── uploads/                  # 上传的图片（生产环境）
├── .env.example              # 环境变量示例
├── .gitignore                # Git 忽略文件
└── package.json              # 项目配置
```

## 🗄️ 数据库 Schema

### Category（分类表）
```prisma
model Category {
  id        String   @id @default(cuid())
  name      String              // 分类名称
  code      String   @unique    // 分类编码（唯一）
  remark    String?             // 分类备注
  content   Content?            // 关联的内容
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

### Content（内容表）
```prisma
model Content {
  id        String   @id @default(cuid())
  categoryId String  @unique    // 关联分类 ID
  category   Category @relation(...)
  blocks     String              // 图文内容（JSON 格式）
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

## 📝 可用脚本

```bash
# 开发
bun run dev              # 启动开发服务器

# 构建
bun run build            # 构建生产版本

# 生产
bun start                # 启动生产服务器

# 数据库
bun run db:push          # 推送 Schema 到数据库
bun run db:generate      # 生成 Prisma Client
bun run db:migrate       # 运行数据库迁移
bun run db:reset         # 重置数据库

# 代码检查
bun run lint             # 运行 ESLint
```

## 🎨 使用说明

### 管理后台

1. **创建分类**
   - 点击"新增分类"按钮
   - 填写分类名称和编码（必填）
   - 可选填写备注信息
   - 点击"保存"

2. **编辑内容**
   - 点击分类卡片上的"编辑内容"按钮
   - 点击"添加文字"或"上传图片"
   - 使用 ↑↓ 按钮调整顺序
   - 点击垃圾桶图标删除
   - 点击"保存内容"

3. **管理分类**
   - 点击编辑图标修改分类信息
   - 点击删除图标删除分类（带确认提示）

### 前端展示

1. **查看分类列表**
   - 点击顶部"前端展示"标签
   - 浏览所有分类

2. **查看详细内容**
   - 点击任意分类卡片
   - 查看该分类的图文内容
   - 点击"返回列表"返回

## 🔧 配置说明

### 环境变量

创建 `.env` 文件（参考 `.env.example`）：

```env
# 数据库配置
DATABASE_URL=file:./db/custom.db
```

### 上传文件存储

- **开发环境**：`public/uploads/`
- **生产环境**：项目根目录的 `uploads/`
- **访问方式**：`/api/uploads/<filename>`

## 🐛 常见问题

### 1. 数据库连接失败
```bash
# 确保已运行数据库推送
bun run db:push

# 检查 .env 文件中的 DATABASE_URL 是否正确
```

### 2. 图片上传失败
- 检查 `uploads/` 目录是否存在
- 检查文件大小是否超过限制
- 查看浏览器控制台错误信息

### 3. 保存内容时出现错误
- 确保分类信息已正确加载
- 查看浏览器控制台和服务器日志
- 尝试关闭对话框后重新打开

### 4. 生产环境图片 404
- 确保 `uploads/` 目录存在
- 检查文件权限
- 确认 API 路由配置正确

## 📄 许可证

MIT License

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📞 支持

如有问题，请通过以下方式联系：
- 提交 GitHub Issue
- 发送邮件至 [your-email@example.com]

---

Built with ❤️ using Next.js 16, TypeScript, and Tailwind CSS
