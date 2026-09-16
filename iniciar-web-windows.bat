@echo off
REM Script de inicio para Windows - Vidrios y Aluminios El Proletario
REM Doble click para ejecutar

echo.
echo ============================================
echo   El Proletario - Iniciando web local
echo ============================================
echo.

REM Verificar que Node.js está instalado
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js no está instalado.
    echo Descárgalo de: https://nodejs.org
    pause
    exit /b 1
)

REM Verificar que node_modules existe, si no, instalar
if not exist "node_modules" (
    echo [INFO] Primera vez: instalando dependencias...
    echo Esto puede tardar 5-10 minutos. Se paciente.
    echo.
    call npm install
    if %errorlevel% neq 0 (
        echo [ERROR] Falló la instalación. Prueba: npm install --legacy-peer-deps
        pause
        exit /b 1
    )
)

echo.
echo [OK] Iniciando servidor de desarrollo...
echo.
echo Tu web estará disponible en: http://localhost:3000
echo Presiona Ctrl+C en esta ventana para detener.
echo.

call npm run dev

pause
