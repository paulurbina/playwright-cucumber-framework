# 🎨 GUÍA VISUAL - Ejemplos de Uso del Framework

## 📖 Tabla de Contenidos
1. [Ejemplo Completo Paso a Paso](#ejemplo-completo)
2. [Casos de Uso Reales](#casos-de-uso)
3. [Snippets Útiles](#snippets)
4. [Tips y Trucos](#tips)

---

## 🎯 Ejemplo Completo Paso a Paso

### Escenario: Agregar una nueva página de Login

#### 1️⃣ Crear el POM

```javascript
// src/pages/LoginPage.js
import { BasePage } from './BasePage.js';

export class LoginPage extends BasePage {
  constructor(page) {
    // Definir TODOS los elementos de la página
    const elements = {
      // Campos de entrada
      emailInput: 'input[name="email"]',
      passwordInput: 'input[type="password"]',
      
      // Botones
      loginButton: 'button[type="submit"]',
      forgotPasswordLink: 'a[href*="forgot-password"]',
      signUpLink: 'a[href*="signup"]',
      
      // Mensajes
      errorMessage: '.error-message',
      successMessage: '.success-message',
      
      // Elementos visuales
      logo: '.login-logo',
      backgroundImage: '.login-background'
    };

    super(page, elements);
    this.loginUrl = `${this.baseUrl}/login`;
  }

  // Métodos específicos (opcionales)
  async login(email, password) {
    await this.sendAction('escribe', 'campo', 'emailInput', email);
    await this.sendAction('escribe', 'campo', 'passwordInput', password);
    await this.sendAction('hace clic', 'botón', 'loginButton');
  }
}
```

#### 2️⃣ Exportar el POM

```javascript
// src/pages/index.js
export { BasePage } from './BasePage.js';
export { HomePage } from './HomePage.js';
export { ProductPage } from './ProductPage.js';
export { LoginPage } from './LoginPage.js'; // ← Agregar esta línea
```

#### 3️⃣ Crear el Feature

```gherkin
# features/auth/login.feature
# language: es

Característica: Login de Usuario
  Como usuario registrado
  Quiero poder iniciar sesión
  Para acceder a mi cuenta

  Antecedentes:
    Dado la configuración del POM ha sido inicializada para "LoginPage"

  @auth @login @smoke
  Escenario: Login exitoso con credenciales válidas
    Dado el usuario ingresa a la página "home"
    Cuando el usuario escribe en el campo "emailInput" con el valor "test@example.com"
    Y el usuario escribe en el campo "passwordInput" con el valor "Password123!"
    Y el usuario hace clic en el botón "loginButton"
    Y el usuario espera 2 segundos
    Entonces la URL debe "contener" "/dashboard"
    Y el elemento "successMessage" debe "estar visible"

  @auth @login @negative
  Escenario: Login fallido con credenciales inválidas
    Dado el usuario ingresa a la página "home"
    Cuando el usuario escribe en el campo "emailInput" con el valor "invalid@example.com"
    Y el usuario escribe en el campo "passwordInput" con el valor "wrongpassword"
    Y el usuario hace clic en el botón "loginButton"
    Y el usuario espera 2 segundos
    Entonces el elemento "errorMessage" debe "estar visible"
    Y el elemento "errorMessage" debe "contener texto" "Credenciales inválidas"

  @auth @design @responsive
  Esquema del escenario: Validar diseño de login en diferentes dispositivos
    Dado el usuario está en un dispositivo "<dispositivo>"
    Cuando el usuario ingresa a la página "home"
    Entonces el elemento "logo" debe "estar visible"
    Y el elemento "emailInput" debe "estar visible"
    Y el elemento "loginButton" debe "estar habilitado"
    Y se toma un screenshot llamado "login-<dispositivo>"

    Ejemplos:
      | dispositivo |
      | mobile      |
      | tablet      |
      | desktop     |
```

#### 4️⃣ Ejecutar

```bash
# Ejecutar solo los tests de login
npx cucumber-js features/auth/login.feature

# Ejecutar con tag específico
npm run test:tag "@login"

# Modo visual para debugging
HEADLESS=false npm run test:tag "@login"
```

#### ✅ Resultado

**¡Sin crear ningún step definition nuevo!** 

Los steps genéricos ya manejan todo:
- Escribir en campos
- Hacer clic en botones
- Validar elementos
- Cambiar viewports
- Tomar screenshots

---

## 💼 Casos de Uso Reales

### Caso 1: E-commerce - Flujo de Compra Completo

```gherkin
# features/checkout/purchase-flow.feature
Característica: Flujo de Compra Completo

  @e2e @critical
  Escenario: Usuario completa una compra exitosa
    # HomePage
    Dado la configuración del POM ha sido inicializada para "HomePage"
    Y el usuario ingresa a la página "home"
    Cuando el usuario escribe en el campo "searchInput" con el valor "laptop"
    Y el usuario hace clic en el botón "searchButton"
    
    # ProductPage
    Dado la configuración del POM ha sido inicializada para "ProductPage"
    Y el usuario espera 2 segundos
    Cuando el usuario selecciona en el dropdown "sizeSelector" con el valor "15 pulgadas"
    Y el usuario hace clic en el botón "addToCartButton"
    Y el usuario espera 1 segundos
    Entonces el elemento "successMessage" debe "estar visible"
    
    # CartPage (asumiendo que existe)
    Dado la configuración del POM ha sido inicializada para "CartPage"
    Cuando el usuario hace clic en el elemento "cartIcon"
    Entonces debe haber 1 elementos "cartItem"
    
    # CheckoutPage (asumiendo que existe)
    Dado la configuración del POM ha sido inicializada para "CheckoutPage"
    Cuando el usuario hace clic en el botón "checkoutButton"
    Y el usuario espera 2 segundos
    Entonces la URL debe "contener" "/checkout"
```

### Caso 2: Validación de Tema Dark/Light Mode

```gherkin
Característica: Validación de Temas

  Antecedentes:
    Dado la configuración del POM ha sido inicializada para "HomePage"
    Y el usuario ingresa a la página "home"

  @design @theme
  Escenario: Validar tema claro (light mode)
    Cuando el usuario hace clic en el botón "lightModeToggle"
    Y el usuario espera 1 segundos
    Entonces el elemento "body" debe "tener fondo" "rgb(255, 255, 255)"
    Y el elemento "header" debe "tener fondo" "rgb(248, 249, 250)"

  @design @theme
  Escenario: Validar tema oscuro (dark mode)
    Cuando el usuario hace clic en el botón "darkModeToggle"
    Y el usuario espera 1 segundos
    Entonces el elemento "body" debe "tener fondo" "rgb(33, 37, 41)"
    Y el elemento "header" debe "tener fondo" "rgb(52, 58, 64)"
```

### Caso 3: Formulario Multi-paso

```gherkin
Característica: Formulario de Registro Multi-paso

  @forms @registration
  Escenario: Completar formulario de registro en 3 pasos
    Dado la configuración del POM ha sido inicializada para "RegistrationPage"
    Y el usuario ingresa a la página "home"
    
    # Paso 1: Información Personal
    Cuando el usuario escribe en el campo "firstNameInput" con el valor "Juan"
    Y el usuario escribe en el campo "lastNameInput" con el valor "Pérez"
    Y el usuario escribe en el campo "emailInput" con el valor "juan.perez@example.com"
    Y el usuario hace clic en el botón "nextStepButton"
    
    # Paso 2: Dirección
    Cuando el usuario escribe en el campo "addressInput" con el valor "Av. Principal 123"
    Y el usuario selecciona en el dropdown "countrySelect" con el valor "Perú"
    Y el usuario hace clic en el botón "nextStepButton"
    
    # Paso 3: Confirmación
    Entonces el elemento "summaryName" debe "contener texto" "Juan Pérez"
    Cuando el usuario hace clic en el botón "submitButton"
    Entonces el elemento "successMessage" debe "estar visible"
```

---

## 📝 Snippets Útiles

### Snippet 1: Validar Múltiples Estilos

```gherkin
Escenario: Validar card de producto
  Entonces el elemento "productCard" debe tener los estilos:
    | property          | value              |
    | border-radius     | 8px                |
    | box-shadow        | rgba(0, 0, 0, 0.1) 0px 2px 8px |
    | padding           | 16px               |
    | background-color  | rgb(255, 255, 255) |
```

### Snippet 2: Prueba de Accesibilidad Básica

```gherkin
@a11y @accessibility
Escenario: Validar accesibilidad básica
  Entonces el elemento "mainImage" debe "tener atributo" "alt:Descripción de imagen"
  Y el botón "submitButton" debe "tener atributo" "aria-label:Enviar formulario"
  Y el campo "emailInput" debe "tener atributo" "aria-required:true"
```

### Snippet 3: Prueba de Animaciones

```gherkin
@design @animations
Escenario: Validar animación de hover en botón
  Cuando el usuario hace hover en el elemento "primaryButton"
  Y el usuario espera 1 segundos
  Entonces el elemento "primaryButton" debe "tener CSS" "transform: scale(1.05)"
```

### Snippet 4: Validar Orden de Elementos

```gherkin
@design @layout
Escenario: Validar orden de navegación
  Entonces el elemento "logo" debe "estar visible"
  Y el elemento "searchBar" debe "estar visible"
  Y el elemento "cartIcon" debe "estar visible"
  Y debe haber 5 elementos "navLink"
```

### Snippet 5: Prueba Cross-Browser

```gherkin
@cross-browser @critical
Esquema del escenario: Validar consistencia entre browsers
  Dado el usuario está en un dispositivo "desktop"
  Cuando el usuario ingresa a la página "home"
  Entonces el elemento "heroImage" debe "estar visible"
  Y el elemento "heroTitle" debe "tener CSS" "font-size: 48px"
  
  # Ejecutar este escenario 3 veces (una por browser)
  # BROWSER=chromium npm test
  # BROWSER=firefox npm test
  # BROWSER=webkit npm test
```

---

## 💡 Tips y Trucos

### Tip 1: Debugging Visual

```gherkin
# Agregar pausa para inspeccionar visualmente
Cuando el usuario hace clic en el botón "addToCart"
Y el usuario espera 5 segundos  # ← Tiempo para inspeccionar
Entonces el elemento "cartBadge" debe "estar visible"
```

### Tip 2: Validaciones Condicionales

```javascript
// En el POM, agregar método custom
async validateProductAvailability() {
  const isInStock = await this.getElement('stockStatus')
    .textContent()
    .then(text => text.includes('En stock'));
    
  if (isInStock) {
    await this.validate('botón', 'addToCartBtn', 'estar habilitado');
  } else {
    await this.validate('botón', 'addToCartBtn', 'estar deshabilitado');
  }
}
```

### Tip 3: Data-Driven Tests

```gherkin
@data-driven
Esquema del escenario: Búsqueda con diferentes términos
  Cuando el usuario escribe en el campo "searchInput" con el valor "<termino>"
  Y el usuario hace clic en el botón "searchButton"
  Entonces la página debe contener el texto "<resultado_esperado>"

  Ejemplos:
    | termino    | resultado_esperado        |
    | laptop     | Laptops disponibles       |
    | mouse      | Mouse y accesorios        |
    | teclado    | Teclados mecánicos        |
    | monitor    | Monitores gaming          |
```

### Tip 4: Screenshots Comparativos

```gherkin
@visual-regression
Escenario: Comparar diseño antes y después
  Dado el usuario está en un dispositivo "desktop"
  Cuando el usuario ingresa a la página "home"
  Entonces se toma un screenshot llamado "home-before"
  
  # Hacer cambios
  Cuando el usuario hace clic en el botón "darkModeToggle"
  Entonces se toma un screenshot llamado "home-after"
  
  # Comparar manualmente o con herramientas de diff
```

### Tip 5: Reutilizar Pasos Comunes

```gherkin
# Crear un Background común
Antecedentes:
  Dado la configuración del POM ha sido inicializada para "HomePage"
  Y el usuario está en un dispositivo "desktop"
  Y el usuario ingresa a la página "home"

# Ahora todos los escenarios empiezan desde aquí
@smoke
Escenario: Test 1
  Cuando el usuario hace clic en el botón "productsLink"
  # ... resto del test

@smoke
Escenario: Test 2
  Cuando el usuario hace clic en el botón "contactLink"
  # ... resto del test
```

---

## 🎓 Patrones Avanzados

### Patrón 1: Page Transitions

```gherkin
Escenario: Navegar entre múltiples páginas
  # Home → Productos
  Dado la configuración del POM ha sido inicializada para "HomePage"
  Cuando el usuario hace clic en el link "productsLink"
  
  # Productos → Detalle
  Dado la configuración del POM ha sido inicializada para "ProductPage"
  Cuando el usuario hace clic en el elemento "productCard"
  
  # Detalle → Carrito
  Cuando el usuario hace clic en el botón "addToCartButton"
  Dado la configuración del POM ha sido inicializada para "CartPage"
  Cuando el usuario hace clic en el elemento "cartIcon"
```

### Patrón 2: Estado Compartido

```gherkin
Escenario: Mantener estado entre pasos
  Cuando el usuario escribe en el campo "searchInput" con el valor "laptop gaming"
  Y el usuario hace clic en el botón "searchButton"
  # El término de búsqueda se mantiene en la URL
  Entonces la URL debe "contener" "q=laptop+gaming"
```

### Patrón 3: Validación en Cadena

```gherkin
Escenario: Validaciones múltiples encadenadas
  Entonces el elemento "productCard" debe "estar visible"
  Y el elemento "productCard" debe "tener clase" "in-stock"
  Y el elemento "productCard" debe "tener CSS" "opacity: 1"
  Y el campo "productTitle" debe "contener texto" "Gaming"
```

---

## 🚀 Comandos Quick Reference

```bash
# Desarrollo local
HEADLESS=false SLOW_MO=300 npm test

# Test específico
npx cucumber-js features/auth/login.feature:15

# Por tags
npm run test:tag "@smoke"
npm run test:tag "@design and not @skip"

# Múltiples browsers
npm run test:all-browsers

# Con debug
PWDEBUG=1 npm test
```

---

**¡Listo para empezar a automatizar! 🎉**
