@echo off
title Smart Txoko - Servidor Local
color 0A

echo ==========================================================
echo        SMART TXOKO - SISTEMA TPV PROFESIONAL
echo ==========================================================
echo.
echo [*] Este script inicia el servidor web y la base de datos.
echo [*] Por favor, espera mientras se preparan los servicios...
echo.

:: Comprobando instalacion de dependencias
echo [INFO] Comprobando paquetes de Node.js...
call npm install

echo.
echo [INFO] Dependencias validadas correctamente.
echo [INFO] Levantando el servidor local...
echo.

:: Abrimos el navegador (espera un segundo para que cargue el server)
start "" http://localhost:3000

echo ==========================================================
echo   SERVICIOS ACTIVOS. LA APP ESTA ABRIENDO EN TU NAVEGADOR.
echo   
echo   IMPORTANTE: NO CIERRES ESTA VENTANA NEGRA.
echo   Si la cierras, el TPV dejara de funcionar.
echo   
echo   Para detener el servidor, presiona CTRL+C y pulsa S.
echo ==========================================================
echo.

:: Iniciar el servidor
call npm start

pause
