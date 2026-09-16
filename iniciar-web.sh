#!/bin/bash
# Script de inicio para Mac/Linux - Vidrios y Aluminios El Proletario
# Ejecutar con: ./iniciar-web.sh

set -e

echo ""
echo "============================================"
echo "  El Proletario - Iniciando web local"
echo "============================================"
echo ""

# Verificar Node.js
if ! command -v node &> /dev/null; then
    echo "[ERROR] Node.js no está instalado."
    echo "Descárgalo de: https://nodejs.org"
    exit 1
fi

# Verificar node_modules
if [ ! -d "node_modules" ]; then
    echo "[INFO] Primera vez: instalando dependencias..."
    echo "Esto puede tardar 5-10 minutos. Se paciente."
    echo ""
    npm install
fi

echo ""
echo "[OK] Iniciando servidor de desarrollo..."
echo ""
echo "Tu web estará disponible en: http://localhost:3000"
echo "Presiona Ctrl+C para detener."
echo ""

npm run dev
