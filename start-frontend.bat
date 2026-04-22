@echo off
chcp 65001 >nul
echo ═══════════════════════════════════════
echo   GemAI 智创 - 启动前端服务
echo ═══════════════════════════════════════
echo.

echo [1/3] 检查 Node.js...
node --version
if errorlevel 1 (
    echo ❌ 未检测到 Node.js，请先安装 Node.js 18+
    echo 下载地址: https://nodejs.org/
    pause
    exit /b 1
)

echo.
echo [2/3] 安装依赖...
cd frontend
call npm install

echo.
echo [3/3] 启动前端服务...
call npm run dev

pause
