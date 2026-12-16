@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo 正在启动《计算机程序设计》复习电子书...
echo 启动后请访问：http://127.0.0.1:4173
node server.mjs
pause
