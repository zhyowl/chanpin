# 🚀 快速开始指南

从 GitHub 克隆项目并快速运行的步骤。

## 方法一：使用命令行

### 1. 克隆项目
```bash
git clone <你的仓库地址>
cd content-management-platform
```

### 2. 安装依赖
```bash
# 使用 Bun（推荐）
bun install

# 或使用 npm
npm install
```

### 3. 配置环境变量
```bash
# 复制环境变量示例文件
cp .env.example .env

# 编辑 .env 文件
# Windows: notepad .env
# Mac/Linux: nano .env
```

在 `.env` 文件中添加：
```
DATABASE_URL=file:./db/custom.db
```

### 4. 初始化数据库
```bash
bun run db:push
```

### 5. 启动开发服务器
```bash
bun run dev
```

### 6. 访问应用
打开浏览器访问：http://localhost:3000

---

## 方法二：使用 Visual Studio Code

### 1. 克隆仓库
1. 打开 VS Code
2. 按 `Ctrl+Shift+P` 打开命令面板
3. 输入 "Git: Clone"
4. 粘贴仓库地址
5. 选择保存位置

### 2. 打开项目
克隆完成后，VS Code 会提示打开项目，点击 "Open Repository"

### 3. 打开终端
在 VS Code 中按 `` Ctrl+` `` 打开终端

### 4. 执行以下命令
```bash
# 安装依赖
bun install

# 复制环境变量文件
cp .env.example .env

# 初始化数据库
bun run db:push

# 启动开发服务器
bun run dev
```

### 5. 在浏览器中查看
点击 VS Code 终端中显示的链接：http://localhost:3000

---

## 📦 安装 Bun（如果尚未安装）

### Windows
1. 访问 [bun.sh](https://bun.sh)
2. 下载 Windows 安装程序
3. 运行安装程序

### 验证安装
```bash
bun --version
```

---

## 🛠️ 常用命令

```bash
# 开发
bun run dev              # 启动开发服务器

# 构建
bun run build            # 构建生产版本

# 生产
bun start                # 启动生产服务器

# 数据库
bun run db:push          # 推送 Schema 到数据库
bun run db:studio        # 打开 Prisma Studio（可视化数据库管理）
bun run db:reset         # 重置数据库（清空所有数据）

# 代码检查
bun run lint             # 运行 ESLint
```

---

## 📝 创建第一个分类

1. 访问 http://localhost:3000
2. 点击"新增分类"按钮
3. 填写信息：
   - 分类名称：例如"产品展示"
   - 分类编码：例如"product"
   - 备注：（可选）
4. 点击"保存"

5. 点击分类卡片上的"编辑内容"
6. 点击"添加文字"或"上传图片"
7. 编辑完成后点击"保存内容"

8. 切换到"前端展示"标签，查看效果

---

## 🐛 遇到问题？

### 问题 1：端口 3000 被占用
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <进程ID> /F

# 或使用其他端口
bun run dev -- -p 3001
```

### 问题 2：数据库连接失败
```bash
# 删除旧的数据库文件
rm db/*.db  # Mac/Linux
del db\*.db  # Windows

# 重新初始化
bun run db:push
```

### 问题 3：依赖安装失败
```bash
# 清理缓存
rm -rf node_modules
bun install

# 或使用 npm
rm -rf node_modules
npm install
```

---

## 📚 下一步

- 阅读 [README.md](./README.md) 了解完整功能
- 查看 [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) 了解如何部署

---

祝你使用愉快！🎉
