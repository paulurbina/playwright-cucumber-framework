# ⚡ QUICK START - Framework Playwright + Cucumber

## 📦 Descarga y Extracción

```bash
# 1. Descargar el archivo playwright-cucumber-design.tar.gz

# 2. Extraer
tar -xzf playwright-cucumber-design.tar.gz

# 3. Entrar al directorio
cd playwright-cucumber-design
```

## 🚀 Instalación (3 comandos)

```bash
# 1. Instalar dependencias de Node.js
npm install

# 2. Instalar browsers de Playwright
npx playwright install

# 3. Copiar configuración
cp .env.example .env
```

## ✅ Verificar Instalación

```bash
# Ejecutar un test simple
npm test -- features/design/responsive-design.feature

# Si funciona, verás:
# ✅ Escenarios ejecutados
# 📊 Reporte generado
```

## 🎯 Primeros Pasos

### 1. Ver los Features Disponibles

```bash
ls features/design/
# responsive-design.feature
# css-validation.feature
# user-interactions.feature
# product-page.feature
```

### 2. Ejecutar Tests

```bash
# Modo headless (default)
npm test

# Modo visible (para ver el navegador)
HEADLESS=false npm test

# Solo tests responsive
npm run test:tag "@responsive"
```

### 3. Cambiar de Browser

```bash
# Chrome/Chromium (default)
npm test

# Firefox
BROWSER=firefox npm test

# Safari (WebKit)
BROWSER=webkit npm test
```

## 📝 Tu Primer Test

Edita un feature existente o crea uno nuevo:

```bash
# Editar feature existente
nano features/design/responsive-design.feature

# O crear uno nuevo
touch features/my-first-test.feature
```

Ejemplo de contenido:

```gherkin
# language: es

Característica: Mi Primera Prueba

  @smoke
  Escenario: Verificar que la página carga
    Dado la configuración del POM ha sido inicializada para "HomePage"
    Cuando el usuario ingresa a la página "home"
    Entonces el elemento "logo" debe "estar visible"
```

Ejecutar:

```bash
npx cucumber-js features/my-first-test.feature
```

## 🎨 Crear Tu Primera Página

1. **Crear el POM:**

```javascript
// src/pages/MiPagina.js
import { BasePage } from './BasePage.js';

export class MiPagina extends BasePage {
  constructor(page) {
    const elements = {
      titulo: 'h1',
      boton: 'button.primary'
    };
    super(page, elements);
  }
}
```

2. **Exportar:**

```javascript
// Agregar a src/pages/index.js
export { MiPagina } from './MiPagina.js';
```

3. **Usar en Feature:**

```gherkin
Dado la configuración del POM ha sido inicializada para "MiPagina"
```

## 📊 Ver Reportes

```bash
# Después de ejecutar tests
open reports/cucumber-report.html  # macOS
xdg-open reports/cucumber-report.html  # Linux
start reports/cucumber-report.html  # Windows
```

## 🐛 Debugging

```bash
# Modo debug con Playwright Inspector
PWDEBUG=1 npm test

# O agregar en el feature:
# Y el usuario espera 10 segundos
```

## 📚 Documentación

- `README.md` - Documentación completa
- `EXAMPLES.md` - Ejemplos de uso
- `EXTENDING.md` - Cómo extender el framework
- `COMMANDS.md` - Lista de comandos

## ❓ Problemas Comunes

### Error: "Cannot find module"

```bash
# Reinstalar dependencias
rm -rf node_modules
npm install
```

### Error: "Browser not installed"

```bash
# Reinstalar browsers
npx playwright install --force
```

### Tests fallan inmediatamente

```bash
# Verificar que el sitio esté accesible
# Editar .env y cambiar BASE_URL si es necesario
nano .env
```

## 🎓 Recursos Adicionales

- Playwright Docs: https://playwright.dev/
- Cucumber Docs: https://cucumber.io/docs/cucumber/
- Gherkin Reference: https://cucumber.io/docs/gherkin/reference/

## 💡 Tips

1. **Siempre** usa `HEADLESS=false` cuando estés desarrollando tests
2. Los steps genéricos están en `src/steps/commonSteps.js`
3. NO necesitas crear nuevos steps para cada página
4. Usa tags (`@smoke`, `@design`, etc.) para organizar tests
5. Los screenshots de fallos están en `screenshots/`

## ✨ Siguiente Nivel

Una vez que domines lo básico:

1. Lee `EXTENDING.md` para agregar funcionalidades
2. Revisa `EXAMPLES.md` para patrones avanzados
3. Experimenta con diferentes browsers y viewports
4. Crea tus propios POMs para tu aplicación

---

**¿Listo? ¡Empieza con `npm test`! 🚀**
