@echo off
chcp 65001 >nul
echo ═══════════════════════════════════════
echo   GemAI 智创 - 启动后端服务
echo ═══════════════════════════════════════
echo.

echo [1/3] 检查 Python...
python --version
if errorlevel 1 (
    echo ❌ 未检测到 Python，请先安装 Python 3.10+
    echo 下载地址: https://www.python.org/downloads/
    pause
    exit /b 1
)

echo.
echo [2/3] 安装依赖...
pip install -r requirements.txt

echo.
echo [3/3] 启动后端服务...
cd backend
python main.py

pause
