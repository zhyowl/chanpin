@echo off
chcp 65001 >nul
echo ========================================
echo   Git 快速推送脚本
echo ========================================
echo.

REM 检查 Git 是否安装
where git >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ 未检测到 Git，请先安装 Git
    echo    访问 https://git-scm.com/downloads 下载安装
    pause
    exit /b 1
)

echo ✅ 检测到 Git
echo.

REM 检查是否已初始化 Git 仓库
if not exist .git (
    echo 📝 初始化 Git 仓库...
    git init
)

REM 检查是否有远程仓库
git remote >nul 2>&1
if %errorlevel% neq 0 (
    echo.
    echo 🔗 请输入 GitHub 仓库地址：
    echo    格式: https://github.com/用户名/仓库名.git
    echo.
    set /p REPO_URL="仓库地址: "
    git remote add origin %REPO_URL%
)

echo.
echo 📋 查看更改的文件...
git status
echo.

echo 💬 请输入提交信息（例如: 更新功能）:
set /p COMMIT_MSG="提交信息: "
echo.

echo 📦 添加所有更改...
git add .

echo ✅ 提交更改...
git commit -m "%COMMIT_MSG%"

echo.
echo 🚀 推送到 GitHub...
echo.
git push -u origin main

if %errorlevel% neq 0 (
    echo.
    echo ❌ 推送失败！
    echo    可能的原因：
    echo    1. 仓库地址不正确
    echo    2. 身份验证失败（需要 Personal Access Token）
    echo    3. 网络连接问题
    echo.
    echo    解决方法：
    echo    1. 检查仓库地址是否正确
    echo    2. 创建 GitHub Personal Access Token
    echo    3. 使用 Token 代替密码
    echo.
) else (
    echo.
    echo ✅ 推送成功！
    echo.
    echo    在 GitHub 查看你的项目：
    git remote get-url origin
)

echo.
pause
