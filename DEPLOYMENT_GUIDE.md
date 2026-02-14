# 🚀 Windows 11 部署指南 - 从本地到 GitHub

本指南将详细指导您如何在 Windows 11 上使用 Visual Studio Code 将项目部署到 GitHub。

## 📋 前置准备

### 1. 安装必要软件

#### A. 安装 Git
1. 访问 [Git 官网](https://git-scm.com/downloads)
2. 下载 Windows 版本
3. 运行安装程序，使用默认设置
4. 安装完成后，打开命令提示符或 PowerShell，输入：
   ```bash
   git --version
   ```
   如果显示版本号，说明安装成功

#### B. 安装 Node.js（推荐安装 Bun）
1. **选择 Bun（推荐，更快）**
   - 访问 [Bun 官网](https://bun.sh)
   - 下载 Windows 版本
   - 运行安装程序

   **验证安装：**
   ```bash
   bun --version
   ```

2. **或使用 Node.js**
   - 访问 [Node.js 官网](https://nodejs.org/)
   - 下载 LTS 版本（长期支持版）
   - 运行安装程序

   **验证安装：**
   ```bash
   node --version
   npm --version
   ```

#### C. 安装 Visual Studio Code
1. 访问 [VS Code 官网](https://code.visualstudio.com/)
2. 下载 Windows 版本
3. 运行安装程序，建议勾选"添加到 PATH"

---

## 📁 第一步：准备本地项目

### 1. 确认项目文件
确保项目目录包含以下重要文件：

```
my-project/
├── src/
│   ├── app/
│   ├── components/
│   └── lib/
├── prisma/
│   └── schema.prisma
├── public/
├── uploads/
├── .env                 # 本地配置，不要提交
├── .env.example         # 环境变量示例，会提交
├── .gitignore           # Git 忽略配置
├── package.json
├── next.config.ts
├── tsconfig.json
└── README.md
```

### 2. 检查 .gitignore 文件
确认 `.gitignore` 文件包含以下内容（已经配置好，无需修改）：

```
node_modules
.next/
.env
.env.local
db/*.db
uploads/
*.log
```

### 3. 清理不需要的文件
删除以下文件（如果存在）：
- `dev.log` - 开发日志
- `server.log` - 服务器日志
- `test/` - 测试文件夹
- 其他临时文件

---

## 🌐 第二步：创建 GitHub 仓库

### 1. 注册 GitHub 账号（如果没有）
1. 访问 [github.com](https://github.com)
2. 点击右上角 "Sign up"
3. 填写信息完成注册

### 2. 创建新仓库
1. 登录 GitHub
2. 点击右上角 "+" → "New repository"
3. 填写仓库信息：
   - **Repository name**: `content-management-platform`（或你喜欢的名称）
   - **Description**: 内容管理平台 - 分类管理、图文混编编辑器
   - **Visibility**: 选择 Public（公开）或 Private（私有）
   - **不要勾选** "Add a README file"（我们已经有 README.md）
   - **不要勾选** "Add .gitignore"（我们已经配置好）
   - **不要勾选** "Choose a license"
4. 点击 "Create repository"

### 3. 保存仓库地址
创建成功后，你会看到类似这样的地址：
```
https://github.com/你的用户名/content-management-platform.git
```
**复制这个地址，后面会用到！**

---

## 💻 第三步：使用 VS Code 推送代码到 GitHub

### 方法 A：使用 VS Code 图形界面（推荐新手）

#### 1. 在 VS Code 中打开项目
1. 打开 Visual Studio Code
2. 点击菜单 `File` → `Open Folder...`
3. 选择你的项目文件夹
4. 点击"选择文件夹"

#### 2. 初始化 Git 仓库
1. 在左侧边栏点击源代码管理图标（或按 `Ctrl+Shift+G`）
2. 点击 "Initialize Repository" 按钮
3. VS Code 会自动初始化 Git 仓库

#### 3. 查看更改
1. 你会看到所有未跟踪的文件列表
2. 确认 `.env` 文件不在列表中（在 .gitignore 中）
3. 确认 `node_modules` 不在列表中

#### 4. 提交更改
1. 在消息框中输入提交信息：
   ```
   初始化项目：内容管理平台

   - 添加分类管理功能
   - 添加图文混编编辑器
   - 添加前端展示页面
   - 配置数据库和 API
   ```
2. 点击 "Commit" 按钮（或按 `Ctrl+Enter`）

#### 5. 连接 GitHub 仓库
1. 点击 VS Code 左下角的 `⟳` 图标（同步更改）
2. 选择 "Publish to GitHub"
3. 选择你的 GitHub 账号
4. 选择刚创建的仓库：`content-management-platform`
5. 点击 "Publish"

#### 6. 推送代码
1. VS Code 会自动推送代码到 GitHub
2. 等待完成（取决于文件大小和网络速度）
3. 推送成功后，点击 GitHub 链接查看

### 方法 B：使用命令行（推荐有一定经验的用户）

#### 1. 打开 VS Code 终端
在 VS Code 中：
- 按 `` Ctrl+` ``（反引号）
- 或点击菜单 `Terminal` → `New Terminal`

#### 2. 执行以下命令

```bash
# 1. 初始化 Git 仓库
git init

# 2. 添加所有文件（除 .gitignore 中的）
git add .

# 3. 提交更改
git commit -m "初始化项目：内容管理平台"

# 4. 添加远程仓库（替换为你的仓库地址）
git remote add origin https://github.com/你的用户名/content-management-platform.git

# 5. 推送到 GitHub
git branch -M main
git push -u origin main
```

#### 3. 输入 GitHub 凭据
如果提示输入用户名和密码：
- **用户名**：输入你的 GitHub 用户名
- **密码**：输入你的 **Personal Access Token**（不是登录密码）

**如何获取 Personal Access Token：**
1. GitHub → 右上角头像 → Settings
2. 左侧菜单最下方 → Developer settings
3. Personal access tokens → Tokens (classic)
4. Generate new token → Generate new token (classic)
5. Note: 输入 "VS Code"
6. Expiration: 选择有效期（建议 90 days）
7. 勾选 `repo` 权限
8. 点击 "Generate token"
9. 复制生成的 token（只显示一次！）

---

## ✅ 第四步：验证部署成功

### 1. 在 GitHub 查看项目
1. 访问你的 GitHub 仓库
2. 确认所有文件都已上传
3. 检查 README.md 是否正确显示

### 2. 检查文件完整性
确认以下文件已上传：
- ✅ `src/app/page.tsx`
- ✅ `src/app/api/categories/route.ts`
- ✅ `src/app/api/upload/route.ts`
- ✅ `prisma/schema.prisma`
- ✅ `package.json`
- ✅ `README.md`
- ✅ `.env.example`

确认以下文件**没有**上传：
- ❌ `node_modules/`
- ❌ `.env`
- ❌ `db/*.db`
- ❌ `uploads/`
- ❌ `.next/`
- ❌ `*.log`

---

## 🌍 第五步：部署到生产环境

### 方案 A：部署到 Vercel（最简单，推荐）

#### 1. 准备工作
- 确保代码已推送到 GitHub
- 注册 [Vercel 账号](https://vercel.com/signup)

#### 2. 部署步骤

**步骤 1：连接 Vercel**
1. 登录 [vercel.com](https://vercel.com)
2. 点击 "Sign Up" 或 "Log in"
3. 选择 "Continue with GitHub" 并授权

**步骤 2：导入项目**
1. 点击 "Add New..." → "Project"
2. 在 "Import Git Repository" 中找到你的仓库
3. 点击 "Import"

**步骤 3：配置项目**
1. **Project Name**: 输入项目名称（如：content-platform）
2. **Framework Preset**: Next.js（自动检测）
3. **Root Directory**: `./`（默认）
4. 点击 "Create"

**步骤 4：配置环境变量**
1. 在配置页面找到 "Environment Variables"
2. 添加以下变量：
   - **Key**: `DATABASE_URL`
   - **Value**: `file:./db/custom.db`
3. 点击 "Add"

**步骤 5：部署**
1. 点击 "Deploy" 按钮
2. 等待部署完成（1-3 分钟）
3. 部署成功后会显示：`https://content-platform.vercel.app`

#### 3. 配置数据库（Vercel Postgres）

由于 SQLite 不适合 Vercel，建议使用 Vercel Postgres：

**步骤 1：创建数据库**
1. 在 Vercel 项目页面，点击 "Storage" 标签
2. 点击 "Create Database"
3. 选择 "Postgres"
4. 点击 "Continue"
5. 点击 "Create"

**步骤 2：更新环境变量**
1. 创建成功后，Vercel 会自动更新 `DATABASE_URL`
2. 更新 `.env` 文件中的数据库连接字符串

**步骤 3：运行数据库迁移**
在 Vercel 项目设置中：
1. 添加环境变量 `POSTGRES_PRISMA_URL`（Vercel 自动提供）
2. 重新部署项目

### 方案 B：部署到 Netlify

1. 注册 [Netlify 账号](https://app.netlify.com/signup)
2. 点击 "Add new site" → "Import an existing project"
3. 连接 GitHub 账号
4. 选择你的仓库
5. 配置构建设置：
   - **Build command**: `bun run build` 或 `npm run build`
   - **Publish directory**: `.next`
6. 点击 "Deploy site"

### 方案 C：自托管部署

#### 使用 PM2（推荐）

**步骤 1：安装 PM2**
```bash
npm install -g pm2
```

**步骤 2：构建项目**
```bash
bun run build
```

**步骤 3：使用 PM2 启动**
```bash
pm2 start bun --name "content-platform" -- start
pm2 save
pm2 startup
```

---

## 🔄 日常更新流程

### 修改代码后推送

#### 使用 VS Code 图形界面：

1. **查看更改**
   - 点击左侧源代码管理图标（`Ctrl+Shift+G`）
   - 查看修改的文件

2. **提交更改**
   - 在消息框输入提交说明
   - 点击 "Commit"

3. **推送到 GitHub**
   - 点击左下角同步图标
   - 点击 "Push"

#### 使用命令行：

```bash
# 查看修改的文件
git status

# 添加所有修改的文件
git add .

# 提交更改
git commit -m "描述你的修改"

# 推送到 GitHub
git push
```

---

## 🐛 常见问题解决

### 1. 推送时提示 "Authentication failed"

**原因**：GitHub 不再支持密码登录

**解决方法**：
1. 创建 Personal Access Token（见上面的说明）
2. 推送时使用 Token 代替密码

### 2. 提示 "refusing to merge unrelated histories"

**原因**：本地仓库和远程仓库不相关

**解决方法**：
```bash
git pull origin main --allow-unrelated-histories
git push origin main
```

### 3. 提示 ".env 文件太大" 或其他错误

**原因**：.env 文件不应提交到 GitHub

**解决方法**：
```bash
# 从 Git 中移除 .env（但保留本地文件）
git rm --cached .env

# 提交更改
git commit -m "从 Git 中移除 .env 文件"
git push
```

### 4. Vercel 部署失败

**常见原因**：
- 环境变量未配置
- 构建命令错误
- 依赖版本冲突

**解决方法**：
1. 查看 Vercel 部署日志
2. 确认 `package.json` 中的脚本正确
3. 检查环境变量是否已添加

### 5. 图片上传后在生产环境 404

**原因**：uploads 目录不在 Git 中

**解决方法**：
- 生产环境需要手动创建 `uploads` 目录
- 或使用对象存储服务（如 Cloudinary、AWS S3）

---

## 📝 提交信息规范

使用清晰的提交信息：

```bash
# 添加新功能
git commit -m "feat: 添加分类管理功能"

# 修复 bug
git commit -m "fix: 修复图片上传 404 错误"

# 更新文档
git commit -m "docs: 更新部署指南"

# 重构代码
git commit -m "refactor: 优化 API 路由结构"

# 更新样式
git commit -m "style: 移除图片之间的间距"
```

---

## 🎉 完成！

现在你的项目已经成功部署到 GitHub 并可以在线访问了！

### 后续步骤：
1. ✅ 定期推送代码更新
2. ✅ 配置持续部署（CD）
3. ✅ 添加测试用例
4. ✅ 配置域名（可选）

### 获取帮助：
- GitHub 文档：https://docs.github.com
- Vercel 文档：https://vercel.com/docs
- VS Code 文档：https://code.visualstudio.com/docs

祝你部署顺利！🚀
