@echo off
REM APC-008 · Tokyo Plus Bogota - pipeline completo de keywords + web nueva
REM Uso: ejecutar desde esta carpeta. Si Google bloquea, volver a lanzar (reanuda solo).

setlocal
set PY=C:\Users\pc\AppData\Local\Python\bin\python.exe
cd /d "%~dp0"

echo [1/9] Extrayendo keywords del Excel original...
"%PY%" -u 01_extraer_keywords.py || goto :error

echo [2/9] SERPs de Google (pasada 1)...
node serp_colector.js keywords_input.json serp_p1.json || goto :error

echo [3/9] SERPs de Google (pasada 2)...
node serp_colector.js keywords_input.json serp_p2.json

echo [4/9] SERPs de Google (pasada 3)...
node serp_colector.js keywords_input.json serp_p3.json

echo [5/9] Bing + autocompletado + demanda real...
"%PY%" -u 04_bing.py
"%PY%" -u 05_autocomplete.py
"%PY%" -u 05b_demanda_prefijo.py || goto :error

echo [6/9] Auditoria del sitio del cliente (Wix en vivo)...
"%PY%" -u 03_auditoria_sitio.py || goto :error

echo [7/9] Compilando la muestra web nueva...
pushd ..\tokyo-plus-site
call npm run build
if errorlevel 1 (popd & goto :error)
popd

echo [8/9] Auditando la web nueva y sacando capturas...
REMlibera el puerto por si quedo un servidor de una ejecucion anterior
for /f "tokens=5" %%p in ('netstat -ano ^| findstr ":4321" ^| findstr LISTENING') do taskkill /PID %%p /F >nul 2>&1
set SRVPID=
for /f %%i in ('powershell -NoProfile -Command "(Start-Process -FilePath 'C:\Users\pc\AppData\Local\Python\bin\python.exe' -ArgumentList '-m','http.server','4321','--bind','127.0.0.1' -WorkingDirectory '..\tokyo-plus-site\dist' -WindowStyle Hidden -PassThru).Id"') do set SRVPID=%%i
ping -n 3 127.0.0.1 >nul
node auditar_sitio.js http://127.0.0.1:4321/ sitio_nuevo_audit.json capturas || goto :error
if defined SRVPID taskkill /PID %SRVPID% /F >nul 2>&1

echo [9/9] Generando Excel final + hoja "Sitio nuevo"...
"%PY%" -u 06_analisis_excel.py || goto :error
"%PY%" -u 07_auditar_sitio_nuevo.py || goto :error

echo.
echo LISTO. Revisa CAPCOMstudio_Keywords_Tokio_Analisis.xlsx
echo Capturas de la web nueva en la carpeta capturas\
goto :eof

:error
echo.
echo ERROR en el paso anterior. Revisa el mensaje de arriba.
if defined SRVPID taskkill /PID %SRVPID% /F >nul 2>&1
exit /b 1
