# 🎯 Comandos Útiles - Playwright + Cucumber Framework

## 📦 Instalación y Setup

```bash
# Instalación inicial
npm install

# Instalar browsers de Playwright
npx playwright install

# Instalar un browser específico
npx playwright install chromium
npx playwright install firefox
npx playwright install webkit

# Copiar archivo de configuración
cp .env.example .env
```

## 🚀 Ejecución de Tests

### Ejecución Básica
```bash
# Todos los tests
npm test

# Con modo visible (no headless)
HEADLESS=false npm test

# Con velocidad reducida para debugging
SLOW_MO=500 npm test

# Generar videos
VIDEO=true npm test
```

### Por Browser
```bash
# Chromium (default)
npm run test:chrome

# Firefox
npm run test:firefox

# WebKit (Safari)
npm run test:webkit

# Todos los browsers en paralelo
npm run test:all-browsers
```

### Por Tags
```bash
# Un tag específico
npm run test:tag "@design"

# Múltiples tags (AND)
npm run test:tag "@design and @mobile"

# Tags alternativos (OR)
npx cucumber-js --tags "@mobile or @tablet"

# Excluir tags
npx cucumber-js --tags "not @skip"

# Combinaciones complejas
npx cucumber-js --tags "@design and (@mobile or @tablet) and not @skip"
```

### Features Específicos
```bash
# Un feature específico
npx cucumber-js features/design/responsive-design.feature

# Varios features
npx cucumber-js features/design/responsive-design.feature features/design/css-validation.feature

# Por directorio
npx cucumber-js features/design/
```

### Por Línea
```bash
# Ejecutar solo un escenario específico
npx cucumber-js features/design/responsive-design.feature:10

# Donde :10 es el número de línea del escenario
```

## 🎨 Modos de Ejecución

### Desarrollo
```bash
# Modo visible + lento + un solo thread
HEADLESS=false SLOW_MO=300 npx cucumber-js --parallel 1
```

### Debugging
```bash
# Modo debug con Playwright Inspector
PWDEBUG=1 HEADLESS=false npx cucumber-js

# Con breakpoints en el código
PWDEBUG=1 npm test
```

### CI/CD
```bash
# Modo headless + paralelo + con reportes
HEADLESS=true npx cucumber-js --parallel 3 --format json:reports/cucumber-report.json
```

## 📊 Reportes

```bash
# Generar reporte HTML
npm test

# Los reportes se guardan en:
# - reports/cucumber-report.html
# - reports/cucumber-report.json
# - reports/cucumber-report.xml

# Abrir reporte HTML
open reports/cucumber-report.html  # macOS
xdg-open reports/cucumber-report.html  # Linux
start reports/cucumber-report.html  # Windows
```

## 📸 Screenshots y Videos

```bash
# Screenshots solo se toman en fallos automáticamente
# Se guardan en: screenshots/failed-*.png

# Para grabar videos de todas las ejecuciones
VIDEO=true npm test
# Videos se guardan en: videos/
```

## 🧪 Ejemplos de Comandos Combinados

```bash
# Tests de diseño responsive en mobile con Firefox
BROWSER=firefox npm run test:tag "@responsive and @mobile"

# Tests críticos en modo visible
HEADLESS=false npm run test:tag "@critical"

# Suite completa en todos los browsers
npm run test:all-browsers

# Tests de un feature específico en modo debug
PWDEBUG=1 npx cucumber-js features/design/product-page.feature

# Tests responsive en todos los dispositivos
npm run test:tag "@responsive"

# Solo tests de CSS en desktop
npm run test:tag "@css and @desktop"
```

## 🔍 Debugging

```bash
# Modo debug interactivo
PWDEBUG=1 npm test

# Pausar ejecución en el código
# Agregar en cualquier step:
await this.page.pause();

# Ver console logs del browser
# En el código agregar:
this.page.on('console', msg => console.log(msg.text()));

# Screenshots manuales
await this.page.screenshot({ path: 'debug.png' });

# Ver selectores disponibles
npx playwright codegen https://example.com
```

## 🛠️ Mantenimiento

```bash
# Actualizar Playwright
npm install @playwright/test@latest --save-dev

# Actualizar browsers
npx playwright install --force

# Limpiar reportes y screenshots
rm -rf reports/ screenshots/ videos/

# Ver versiones instaladas
npx playwright --version
npm list @playwright/test
```

## 📝 Crear Nuevos Tests

```bash
# 1. Crear el POM
touch src/pages/MiNuevaPagina.js

# 2. Crear el feature
touch features/mi-feature.feature

# 3. Ejecutar
npx cucumber-js features/mi-feature.feature
```

## 🏷️ Tags Comunes

```bash
@design          # Pruebas de diseño
@responsive      # Pruebas responsive
@mobile          # Solo móvil
@tablet          # Solo tablet
@desktop         # Solo desktop
@css             # Validaciones CSS
@functional      # Pruebas funcionales
@critical        # Pruebas críticas
@smoke           # Suite de smoke tests
@skip            # Omitir en ejecución
```

## 🎯 Casos de Uso Reales

### Smoke Test Rápido
```bash
HEADLESS=true npx cucumber-js --tags "@smoke" --parallel 3
```

### Validación Pre-Deploy
```bash
npm run test:all-browsers -- --tags "@critical"
```

### Regresión Visual Completa
```bash
VIDEO=true npm run test:tag "@design"
```

### Test de una Nueva Feature
```bash
HEADLESS=false SLOW_MO=200 npx cucumber-js features/my-new-feature.feature
```

### CI Pipeline
```bash
#!/bin/bash
export HEADLESS=true
export BROWSER=chromium
npm test -- --parallel 5 --format json:reports/results.json
```

## 🔄 Variables de Entorno

```bash
# Browser
BROWSER=chromium|firefox|webkit

# Modo headless
HEADLESS=true|false

# Velocidad
SLOW_MO=0-1000  # milisegundos de delay

# Videos
VIDEO=true|false

# Ambiente
ENVIRONMENT=dev|staging|prod

# Timeout
DEFAULT_TIMEOUT=30000  # milisegundos

# Debug de Playwright
PWDEBUG=1

# URL base custom
BASE_URL=https://mi-sitio.com
```

## 📚 Recursos Adicionales

```bash
# Documentación oficial de Playwright
open https://playwright.dev/

# Documentación de Cucumber
open https://cucumber.io/docs/cucumber/

# Generar código automáticamente
npx playwright codegen https://example.com

# Ver trace de una ejecución
npx playwright show-trace trace.zip
```

## 🎓 Tips Avanzados

```bash
# Ejecutar con trace para debugging
npx cucumber-js --format json:reports/cucumber.json
# Luego analizar el trace

# Ejecutar solo escenarios fallidos del último run
npx cucumber-js @rerun.txt

# Profile de performance
NODE_OPTIONS="--max-old-space-size=4096" npm test

# Ejecutar en diferentes ambientes
BASE_URL=https://staging.example.com npm test
BASE_URL=https://prod.example.com npm test
```

## 💡 Shortcuts

```bash
# Alias útiles (agregar a .bashrc o .zshrc)
alias pt="npm test"
alias ptd="HEADLESS=false SLOW_MO=200 npm test"
alias ptf="npm run test:tag '@functional'"
alias ptc="npx cucumber-js"
alias ptchrome="npm run test:chrome"
alias ptfirefox="npm run test:firefox"
```
