@echo off
cd /d "C:\Users\91879\Downloads\VahanBazaar-1\VahanBazaar-1"
set NODE_ENV=development
echo Starting VahanBazaar server...
echo Current directory: %CD%
npx tsx server/index.ts