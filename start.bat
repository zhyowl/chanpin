@echo off
chcp 65001 >nul
echo ========================================
echo   内容管理平台 - 快速启动脚本
echo ========================================
echo.

REM 检查是否安装了 Bun
where bun >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ 未检测到 Bun，请先安装 Bun
    echo    访问 https://bun.sh 下载安装
    pause
    exit /b 1
)

echo ✅ 检测到 Bun
echo.

REM 检查 .env 文件
if not exist .env (
    echo ⚠️  未找到 .env 文件
    echo    正在从 .env.example 创建...
    copy .env.example .env >nul
    echo ✅ 已创建 .env 文件
    echo    请根据需要编辑 .env 文件
    echo.
)

REM 检查数据库
if not exist db (
    echo 📁 创建数据库目录...
    mkdir db
)

REM 检查 uploads 目录
if not exist uploads (
    echo 📁 创建上传目录...
    mkdir uploads
)

echo 📦 检查依赖...
if not exist node_modules (
    echo    正在安装依赖，这可能需要几分钟...
    bun install
) else (
    echo    依赖已安装
)
echo.

echo 🗄️  初始化数据库...
bun run db:push
echo.

echo 🚀 启动开发服务器...
echo.
echo ========================================
echo   访问地址: http://localhost:3000
echo ========================================
echo.
echo 按 Ctrl+C 停止服务器
echo.

bun run dev

pause
