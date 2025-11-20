# 📚 Guía para Extender el Framework

Esta guía explica cómo agregar nuevas funcionalidades al framework **SIN crear step definitions repetitivos**.

## 🎯 Filosofía del Framework

**Principio clave:** Los step definitions son **GENÉRICOS** y **REUTILIZABLES**. La lógica específica va en los **POMs**.

```
Features (Gherkin) → Step Definitions Genéricos → POMs Específicos
```

## 📝 1. Agregar Nuevas Acciones

Si necesitas una nueva acción (ej: "arrastra y suelta"), agrégala en **BasePage.js**, NO crees un nuevo step definition.

### Ejemplo: Agregar acción "hace doble clic"

**INCORRECTO ❌:**
```javascript
// NO HAGAS ESTO - crear un nuevo step definition
When('el usuario hace doble clic en {string}', async function(elementId) {
  await this.currentPage.getElement(elementId).dblclick();
});
```

**CORRECTO ✅:**
```javascript
// Editar BasePage.js → método sendAction()
async sendAction(action, elementType, elementId, value = null) {
  const actionMap = {
    'hace clic': async () => await element.click(),
    'hace doble clic': async () => await element.dblclick(), // ← Agregar aquí
    'escribe': async () => await element.fill(value),
    // ... resto de acciones
  };
  
  await actionMap[action]();
}
```

Ahora el step genérico ya existente funcionará automáticamente:
```gherkin
Cuando el usuario hace doble clic en el botón "myButton"
```

## 🎨 2. Agregar Nuevas Validaciones

Similar a las acciones, las validaciones se agregan en **BasePage.js**.

### Ejemplo: Agregar validación "tener borde"

**Editar BasePage.js → método validate():**
```javascript
async validate(elementType, elementId, condition, expectedValue = null) {
  const conditionMap = {
    'estar visible': async () => await expect(element).toBeVisible(),
    'tener borde': async () => { // ← Agregar aquí
      const [width, style, color] = expectedValue.split(' ');
      await expect(element).toHaveCSS('border', `${width} ${style} ${color}`);
    },
    // ... resto de validaciones
  };
  
  await conditionMap[condition]();
}
```

Uso en Gherkin:
```gherkin
Entonces el elemento "card" debe "tener borde" "1px solid rgb(0, 0, 0)"
```

## 🏗️ 3. Crear un Nuevo POM

Cuando agregues una nueva página:

**1. Crear el archivo del POM:**
```javascript
// src/pages/CartPage.js
import { BasePage } from './BasePage.js';

export class CartPage extends BasePage {
  constructor(page) {
    const elements = {
      cartTitle: '.cart-title',
      itemsList: '.cart-items',
      checkoutBtn: '.checkout-button',
      // ... más elementos
    };
    super(page, elements);
  }

  // Métodos específicos de esta página
  async removeItem(index) {
    // Lógica específica
  }
}
```

**2. Exportarlo en index.js:**
```javascript
// src/pages/index.js
export { CartPage } from './CartPage.js';
```

**3. Usarlo en features con el step genérico:**
```gherkin
Dado la configuración del POM ha sido inicializada para "CartPage"
```

¡Listo! No necesitas crear nuevos step definitions.

## 🔄 4. Reutilizar Steps Entre Features

Los steps genéricos funcionan para **CUALQUIER POM**:

```gherkin
# home-page.feature
Dado la configuración del POM ha sido inicializada para "HomePage"
Cuando el usuario hace clic en el botón "searchButton"

# product-page.feature
Dado la configuración del POM ha sido inicializada para "ProductPage"
Cuando el usuario hace clic en el botón "addToCartBtn"

# cart-page.feature
Dado la configuración del POM ha sido inicializada para "CartPage"
Cuando el usuario hace clic en el botón "checkoutBtn"
```

Mismo step, diferentes POMs, diferentes elementos. ✅

## 📦 5. Agregar Métodos Complejos en POMs

Para lógica compleja, crea métodos específicos en el POM:

```javascript
// ProductPage.js
export class ProductPage extends BasePage {
  // ... constructor
  
  async addToCartWithOptions(size, color, quantity) {
    await this.selectSize(size);
    await this.selectColor(color);
    await this.setQuantity(quantity);
    await this.addToCart();
  }
}
```

**Opción A:** Llamar directamente desde otro step:
```javascript
// Crear un step específico para esta página (SOLO si es necesario)
When('el usuario agrega el producto con talla {string}, color {string} y cantidad {int}',
  async function(size, color, quantity) {
    await this.currentPage.addToCartWithOptions(size, color, quantity);
  }
);
```

**Opción B (Recomendada):** Usar steps genéricos:
```gherkin
Cuando el usuario selecciona en el dropdown "sizeSelector" con el valor "M"
Y el usuario hace clic en el elemento "colorRed"
Y el usuario escribe en el campo "quantityInput" con el valor "2"
Y el usuario hace clic en el botón "addToCartButton"
```

## 🎭 6. Agregar Soporte para Nuevos Browsers

El framework ya soporta Chromium, Firefox y WebKit. Para configurar:

```bash
# .env
BROWSER=firefox
```

Para agregar opciones específicas del browser:

```javascript
// src/support/hooks.js
BeforeAll(async function() {
  browser = await browserType.launch({
    headless: false,
    args: ['--start-maximized', '--disable-web-security'] // ← Agregar args aquí
  });
});
```

## 🏷️ 7. Agregar Nuevos Tags

Los tags se definen en los features y se ejecutan así:

```gherkin
@design @responsive @critical
Escenario: Mi escenario importante
```

Ejecutar:
```bash
npm run test:tag "@design"
npm run test:tag "@critical and @responsive"
npm run test:tag "not @skip"
```

## 🛠️ 8. Mejores Prácticas

### DO ✅
- Agregar acciones/validaciones en BasePage.js
- Crear POMs específicos para cada página
- Reutilizar steps genéricos
- Usar nombres descriptivos en elementos
- Agrupar elementos relacionados en el POM

### DON'T ❌
- Crear step definitions repetitivos
- Hardcodear selectores en los steps
- Crear steps específicos para cada página
- Duplicar lógica entre POMs
- Mezclar lógica de negocio en steps

## 📊 9. Estructura de un Feature Completo

```gherkin
# language: es

Característica: Nombre descriptivo
  Como [usuario]
  Quiero [acción]
  Para [beneficio]

  Antecedentes:
    Dado la configuración del POM ha sido inicializada para "MiPOM"
    Y el usuario está en un dispositivo "desktop"

  @tag1 @tag2
  Escenario: Escenario simple
    Dado [precondición]
    Cuando [acción]
    Entonces [resultado esperado]

  @tag3
  Esquema del escenario: Escenario con datos
    Cuando el usuario hace clic en el botón "<elemento>"
    Entonces el elemento "<resultado>" debe "estar visible"

    Ejemplos:
      | elemento | resultado |
      | btn1     | msg1      |
      | btn2     | msg2      |
```

## 🚀 10. Ejemplo Completo: Agregar Login Page

```javascript
// 1. Crear el POM
// src/pages/LoginPage.js
import { BasePage } from './BasePage.js';

export class LoginPage extends BasePage {
  constructor(page) {
    const elements = {
      usernameInput: 'input[name="username"]',
      passwordInput: 'input[name="password"]',
      loginButton: 'button[type="submit"]',
      errorMessage: '.error-message'
    };
    super(page, elements);
    this.loginUrl = `${this.baseUrl}/login`;
  }

  async goToLogin() {
    await this.navigate(this.loginUrl);
  }
}

// 2. Exportar
// src/pages/index.js
export { LoginPage } from './LoginPage.js';

// 3. Crear el feature
// features/auth/login.feature
# language: es

Característica: Login de usuario

  Antecedentes:
    Dado la configuración del POM ha sido inicializada para "LoginPage"
    Y el usuario ingresa a la página "home"

  @auth @login
  Escenario: Login exitoso
    Cuando el usuario escribe en el campo "usernameInput" con el valor "test@example.com"
    Y el usuario escribe en el campo "passwordInput" con el valor "password123"
    Y el usuario hace clic en el botón "loginButton"
    Y el usuario espera 2 segundos
    Entonces la URL debe "contener" "/dashboard"
```

¡Sin crear ningún step definition nuevo! 🎉

## 📞 ¿Preguntas?

Si necesitas agregar funcionalidad que no está cubierta por los steps genéricos:

1. **Primero:** Intenta modificar BasePage.js
2. **Segundo:** Crea un método específico en el POM
3. **Último recurso:** Crea un step específico (documenta por qué fue necesario)

Recuerda: **El objetivo es mantener los steps GENÉRICOS y la lógica ESPECÍFICA en los POMs**.
