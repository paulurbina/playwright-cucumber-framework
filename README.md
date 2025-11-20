# 🎭 Framework de Automatización: Playwright + Cucumber

Framework de automatización de pruebas para validación de diseño UI/UX en e-commerce, construido con **Playwright** y **Cucumber** usando el patrón **Page Object Model**.

## 🎯 Características Principales

- ✅ **Step Definitions Genéricos**: Un solo archivo de steps reutilizables usando REGEX
- ✅ **Page Object Model**: Arquitectura escalable y mantenible
- ✅ **Multi-Browser**: Soporte para Chromium, Firefox y WebKit
- ✅ **Responsive Testing**: Pruebas en diferentes viewports (mobile, tablet, desktop)
- ✅ **CSS Validation**: Validación de estilos, colores y diseño
- ✅ **Cucumber en Español**: Features escritas en lenguaje Gherkin español
- ✅ **Screenshots**: Captura automática en casos de fallo
- ✅ **Reportes HTML**: Generación de reportes detallados

## 📁 Estructura del Proyecto

```
playwright-cucumber-design/
├── src/
│   ├── pages/                    # Page Object Models
│   │   ├── BasePage.js          # Clase base con métodos genéricos
│   │   └── HomePage.js          # POM específico de la página principal
│   ├── steps/                    # Step Definitions
│   │   └── commonSteps.js       # Steps genéricos reutilizables (CLAVE)
│   ├── support/                  # Configuración y helpers
│   │   ├── hooks.js             # Before/After hooks
│   │   └── World.js             # Context compartido
│   └── fixtures/                 # Datos de prueba
│       └── testData.js          # Data centralizada
├── features/                     # Archivos .feature (Gherkin)
│   └── design/
│       ├── responsive-design.feature
│       ├── css-validation.feature
│       └── user-interactions.feature
├── cucumber.js                   # Configuración de Cucumber
├── package.json
└── .env.example                 # Variables de entorno

```

## 🚀 Instalación

```bash
# Clonar el repositorio
git clone <repo-url>
cd playwright-cucumber-design

# Instalar dependencias
npm install

# Instalar browsers de Playwright
npx playwright install

# Copiar archivo de configuración
cp .env.example .env
```

## 🎮 Uso

### Ejecutar todos los tests
```bash
npm test
```

### Ejecutar en un browser específico
```bash
npm run test:chrome     # Chromium
npm run test:firefox    # Firefox
npm run test:webkit     # WebKit (Safari)
```

### Ejecutar todos los browsers en paralelo
```bash
npm run test:all-browsers
```

### Ejecutar por tags
```bash
npm run test:tag "@responsive"
npm run test:tag "@design and @mobile"
npm run test:tag "not @skip"
```

### Ejecutar un feature específico
```bash
npx cucumber-js features/design/responsive-design.feature
```

### Modo headless
```bash
HEADLESS=true npm test
```

### Con videos
```bash
VIDEO=true npm test
```

## 🏗️ Arquitectura del Framework

### 1. Step Definitions Genéricos (Clave del Framework)

El archivo `src/steps/commonSteps.js` contiene **steps genéricos** usando **REGEX** que se reutilizan en todos los features:

```javascript
// UN SOLO STEP para múltiples acciones
When(/^el usuario (hace clic|escribe|selecciona|...) en el (botón|campo|...) "([^"]*)"(?: con el valor "([^"]*)")?$/,
  async function(action, elementType, elementId, value) {
    await this.currentPage.sendAction(action, elementType, elementId, value);
  }
);
```

**Ventajas:**
- ❌ NO crear archivos repetitivos como `homeSteps.js`, `productSteps.js`, etc.
- ✅ Reutilizar el mismo step en diferentes features
- ✅ Mantenimiento centralizado
- ✅ Fácil de extender

### 2. Page Object Model

**BasePage.js** - Clase base con métodos genéricos:
```javascript
export class BasePage {
  async sendAction(action, elementType, elementId, value) {
    // Mapea acciones Gherkin a métodos Playwright
  }
  
  async validate(elementType, elementId, condition, expectedValue) {
    // Mapea validaciones Gherkin a assertions Playwright
  }
}
```

**HomePage.js** - POM específico que extiende BasePage:
```javascript
export class HomePage extends BasePage {
  constructor(page) {
    const elements = {
      logo: 'header .logo',
      searchInput: 'input[type="search"]',
      // ... más elementos
    };
    super(page, elements);
  }
  
  // Métodos específicos de la página
  async searchProduct(productName) { ... }
}
```

### 3. Features en Gherkin (Español)

Ejemplo de feature usando steps genéricos:

```gherkin
# language: es
Característica: Validación de Diseño Responsive

  Escenario: Validar diseño en móvil
    Dado la configuración del POM ha sido inicializada para "HomePage"
    Y el usuario está en un dispositivo "mobile"
    Cuando el usuario ingresa a la página "home"
    Entonces el botón "menuButton" debe "estar visible"
    Y el elemento "logo" debe "estar visible"
```

## 📝 Escribir Nuevos Tests

### 1. Crear un nuevo POM

```javascript
// src/pages/ProductPage.js
import { BasePage } from './BasePage.js';

export class ProductPage extends BasePage {
  constructor(page) {
    const elements = {
      productTitle: '.product-title',
      addToCartBtn: '.add-to-cart',
      priceTag: '.price'
    };
    super(page, elements);
  }
}
```

### 2. Usar los steps genéricos existentes

```gherkin
# features/products.feature
Escenario: Ver detalles del producto
  Dado la configuración del POM ha sido inicializada para "ProductPage"
  Cuando el usuario ingresa a la página "home"
  Y el usuario hace clic en el botón "productCard"
  Entonces el elemento "productTitle" debe "estar visible"
  Y el elemento "addToCartBtn" debe "estar habilitado"
```

## 🎨 Validaciones de Diseño

### Validar estilos CSS
```gherkin
Entonces el elemento "heroButton" debe "tener color" "rgb(255, 255, 255)"
Y el elemento "heroButton" debe "tener fondo" "rgb(0, 123, 255)"
Y el elemento "heroButton" debe "tener CSS" "border-radius: 4px"
```

### Validar múltiples estilos
```gherkin
Entonces el elemento "logo" debe tener los estilos:
  | property         | value     |
  | display          | block     |
  | position         | relative  |
```

### Pruebas responsive
```gherkin
Dado el usuario está en un dispositivo "mobile"
# o
Dado el viewport es de 375x667
```

## 🔧 Configuración

Variables de entorno disponibles en `.env`:

```bash
BROWSER=chromium          # chromium, firefox, webkit
HEADLESS=false           # true/false
SLOW_MO=50              # Milisegundos de delay
VIDEO=false             # Grabar videos
ENVIRONMENT=dev         # dev, staging, prod
DEFAULT_TIMEOUT=30000   # Timeout por defecto
```

## 📊 Reportes

Los reportes se generan automáticamente en la carpeta `reports/`:
- `cucumber-report.html` - Reporte HTML interactivo
- `cucumber-report.json` - Datos JSON
- `cucumber-report.xml` - Formato JUnit

Screenshots de fallos: `screenshots/failed-*.png`

## 🎯 Best Practices

1. **NO crear step definitions repetitivos** - Usa los steps genéricos existentes
2. **Mantener POMs pequeños** - Un POM por página o componente
3. **Usar data-testid** - En elementos importantes para testing
4. **Tags descriptivos** - @design, @responsive, @mobile, @critical
5. **Nombres claros** - En elementos del POM y escenarios

## 🤝 Contribuir

Para agregar nuevos tipos de acciones o validaciones:

1. Edita `src/pages/BasePage.js` (método `sendAction` o `validate`)
2. Los steps genéricos automáticamente soportarán las nuevas acciones
3. No es necesario crear nuevos step definitions

## 📚 Recursos

- [Playwright Docs](https://playwright.dev/)
- [Cucumber.js Docs](https://github.com/cucumber/cucumber-js)
- [Gherkin Reference](https://cucumber.io/docs/gherkin/reference/)

## 📄 Licencia

ISC
