# 🪟 Windows 用户快速指南

本指南专为 Windows 11 用户提供快速启动和部署的说明。

## 🚀 快速启动（开发环境）

### 使用批处理脚本（最简单）

1. **双击运行 `start.bat`**

这个脚本会自动完成以下操作：
- ✅ 检查 Bun 是否已安装
- ✅ 检查并创建 `.env` 文件
- ✅ 创建必要的目录（db、uploads）
- ✅ 检查并安装依赖
- ✅ 初始化数据库
- ✅ 启动开发服务器

2. **访问应用**

打开浏览器访问：http://localhost:3000

3. **停止服务器**

在命令窗口按 `Ctrl + C`

---

## 📤 推送代码到 GitHub

### 使用批处理脚本

1. **双击运行 `git-push.bat`**

这个脚本会自动完成以下操作：
- ✅ 检查 Git 是否安装
- ✅ 初始化 Git 仓库（如果需要）
- ✅ 提示输入 GitHub 仓库地址（首次使用）
- ✅ 显示更改的文件
- ✅ 提示输入提交信息
- ✅ 提交更改
- ✅ 推送到 GitHub

2. **输入信息**

按照提示输入：
- GitHub 仓库地址（首次使用）
- 提交信息（例如：更新分类管理功能）

3. **完成**

推送成功后，脚本会显示你的 GitHub 仓库链接

---

## 🛠️ 手动操作（如果脚本无法运行）

### 方法 1：使用 PowerShell

#### 启动开发服务器
```powershell
# 打开 PowerShell（Win + X → Windows PowerShell）

# 进入项目目录
cd C:\path\to\your\project

# 运行启动命令
.\start.bat
```

#### 推送到 GitHub
```powershell
# 打开 PowerShell

# 进入项目目录
cd C:\path\to\your\project

# 运行推送脚本
.\git-push.bat
```

### 方法 2：使用命令提示符（cmd）

#### 启动开发服务器
```cmd
# 打开命令提示符（Win + R → cmd）

# 进入项目目录
cd C:\path\to\your\project

# 运行启动命令
start.bat
```

#### 推送到 GitHub
```cmd
# 打开命令提示符

# 进入项目目录
cd C:\path\to\your\project

# 运行推送脚本
git-push.bat
```

### 方法 3：使用 Visual Studio Code

#### 启动开发服务器
1. 用 VS Code 打开项目
2. 按 `` Ctrl+` `` 打开终端
3. 输入：
```bash
bun run dev
```

#### 推送到 GitHub
1. 用 VS Code 打开项目
2. 按 `Ctrl+Shift+G` 打开源代码管理
3. 查看更改，输入提交信息
4. 点击 "Commit"
5. 点击左下角同步图标
6. 点击 "Push"

---

## 📦 安装必要软件

### 1. 安装 Git

1. 访问 [Git 官网](https://git-scm.com/downloads)
2. 下载 Windows 版本
3. 运行安装程序
4. 使用默认设置完成安装

**验证安装：**
```cmd
git --version
```

### 2. 安装 Bun（推荐）

1. 访问 [Bun 官网](https://bun.sh)
2. 下载 Windows 安装程序
3. 运行安装程序

**验证安装：**
```cmd
bun --version
```

### 3. 安装 Node.js（备选）

如果不想使用 Bun，可以安装 Node.js：

1. 访问 [Node.js 官网](https://nodejs.org/)
2. 下载 LTS 版本
3. 运行安装程序

**验证安装：**
```cmd
node --version
npm --version
```

---

## 🐛 常见问题

### 问题 1：双击 .bat 文件没反应

**原因：** 文件关联可能有问题

**解决方法：**
1. 右键点击 `.bat` 文件
2. 选择"以管理员身份运行"
3. 或右键 → 编辑 → 确认文件内容正确

### 问题 2：提示 "bun 不是内部或外部命令"

**原因：** Bun 未安装或未添加到 PATH

**解决方法：**
1. 重新安装 Bun
2. 安装时确保勾选"Add to PATH"
3. 重启计算机

### 问题 3：Git 推送失败

**原因：** 身份验证问题

**解决方法：**
1. 创建 GitHub Personal Access Token
2. 推送时使用 Token 代替密码

**创建 Token 步骤：**
1. GitHub → 右上角头像 → Settings
2. Developer settings → Personal access tokens → Tokens (classic)
3. Generate new token → Generate new token (classic)
4. Note: 输入 "Windows"
5. Expiration: 选择 90 days
6. 勾选 `repo`
7. Generate
8. 复制 token（只显示一次！）

### 问题 4：端口 3000 被占用

**解决方法 1：** 关闭占用端口的程序
```cmd
netstat -ano | findstr :3000
taskkill /PID <进程ID> /F
```

**解决方法 2：** 使用其他端口
```cmd
bun run dev -- -p 3001
```

然后访问 http://localhost:3001

### 问题 5：数据库初始化失败

**解决方法：**
```cmd
# 删除旧数据库
del db\*.db

# 重新初始化
bun run db:push
```

---

## 📁 项目目录说明

```
content-management-platform/
├── start.bat          # 快速启动脚本 ⭐
├── git-push.bat       # Git 推送脚本 ⭐
├── src/               # 源代码
├── prisma/            # 数据库配置
├── public/            # 静态资源
├── uploads/           # 上传的文件（自动创建）
├── db/                # 数据库文件（自动创建）
├── .env               # 环境变量（不要提交）
├── .env.example       # 环境变量示例
├── package.json       # 项目配置
└── README.md          # 项目说明
```

---

## 🎯 使用流程

### 第一次使用

1. ✅ 安装 Git
2. ✅ 安装 Bun（或 Node.js）
3. ✅ 创建 GitHub 仓库
4. ✅ 双击 `start.bat` 启动项目
5. ✅ 测试功能
6. ✅ 双击 `git-push.bat` 推送到 GitHub

### 日常开发

1. 修改代码
2. 双击 `start.bat` 测试
3. 双击 `git-push.bat` 推送

---

## 📚 更多帮助

- **详细部署指南**：[DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)
- **快速开始指南**：[QUICK_START.md](./QUICK_START.md)
- **完整说明**：[README.md](./README.md)
- **部署前检查**：[PRE_DEPLOYMENT_CHECKLIST.md](./PRE_DEPLOYMENT_CHECKLIST.md)

---

祝你使用愉快！🎉
