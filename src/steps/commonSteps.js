/**
 * commonSteps.js - Step Definitions GENÉRICOS
 * 
 * IMPORTANTE: Este archivo contiene steps reutilizables usando REGEX
 * Similar a cypress/common/stepDefinition.js
 * 
 * El objetivo es NO crear múltiples archivos con steps repetitivos
 * En su lugar, usamos regex para capturar patrones y delegamos la lógica a los POMs
 */

import { Given, When, Then, Before, After, setDefaultTimeout } from '@cucumber/cucumber';

// Timeout por defecto para los steps
setDefaultTimeout(60000);

/**
 * STEP GENÉRICO: Inicializar POM
 * Ejemplo: Dado la configuración del POM ha sido inicializada para "HomePage"
 * 
 * Similar a: Given('la configuración del POM ha sido inicializada para {string}', (name) => {})
 */
Given('la configuración del POM ha sido inicializada para {string}', async function(pageName) {
  // Importar dinámicamente el POM según el nombre
  const pageModule = await import(`../pages/${pageName}.js`);
  const PageClass = pageModule[pageName];
  
  // Instanciar el POM y guardarlo en el World context
  this.currentPage = new PageClass(this.page);
  this.currentPageName = pageName;
  
  console.log(`✅ POM inicializado: ${pageName}`);
});

/**
 * STEP GENÉRICO: Navegar a una página
 * Ejemplos:
 *   - Dado el usuario ingresa a la página "home"
 *   - Dado el usuario navega a "https://example.com"
 */
Given(/^el usuario (?:ingresa|navega) a (?:la página |)"([^"]*)"$/, async function(url) {
  if (url.startsWith('http')) {
    await this.currentPage.navigate(url);
  } else {
    // Si es un nombre de página, usar el método específico
    await this.currentPage.navigate(this.currentPage.baseUrl);
  }
});

/**
 * STEP GENÉRICO: Realizar acciones sobre elementos
 * 
 * REGEX permite múltiples variaciones:
 *   - Cuando el usuario hace clic en el botón "loginButton"
 *   - Cuando el usuario escribe en el campo "searchInput" con el valor "laptop"
 *   - Cuando el usuario selecciona en el dropdown "category" con el valor "electronics"
 * 
 * Patrón: acción + tipo de elemento + ID del elemento + (opcional) valor
 */
When(
  /^el usuario (hace clic|hace doble clic|hace clic derecho|escribe|escribe lentamente|limpia|selecciona|marca|desmarca|hace hover|presiona|sube archivo|arrastra) en el (botón|campo|link|dropdown|checkbox|input|elemento|selector|icono|imagen) "([^"]*)"(?: con el valor "([^"]*)")?$/,
  async function(action, elementType, elementId, value) {
    await this.currentPage.sendAction(action, elementType, elementId, value);
    console.log(`🎯 Acción: ${action} en ${elementType} "${elementId}"${value ? ` con valor "${value}"` : ''}`);
  }
);

/**
 * STEP GENÉRICO: Esperar tiempo
 * Ejemplo: Cuando el usuario espera 3 segundos
 */
When('el usuario espera {int} segundo(s)', async function(seconds) {
  await this.currentPage.wait(seconds);
});

/**
 * STEP GENÉRICO: Validaciones de elementos
 * 
 * REGEX permite múltiples tipos de validaciones:
 *   - Entonces el botón "loginButton" debe "estar visible"
 *   - Entonces el campo "productTitle" debe "contener texto" "Laptop"
 *   - Entonces el elemento "heroButton" debe "tener color" "rgb(255, 0, 0)"
 *   - Entonces el botón "submitBtn" debe "estar habilitado"
 * 
 * Patrón: tipo de elemento + ID + condición + (opcional) valor esperado
 */
Then(
  /^(?:el|la) (botón|campo|elemento|link|dropdown|checkbox|input|selector|imagen|sección|lista|icono) "([^"]*)" debe "([^"]*)"(?: "([^"]*)")?$/,
  async function(elementType, elementId, condition, expectedValue) {
    await this.currentPage.validate(elementType, elementId, condition, expectedValue);
    console.log(`✓ Validación: ${elementType} "${elementId}" → ${condition}${expectedValue ? ` → "${expectedValue}"` : ''}`);
  }
);

/**
 * STEP GENÉRICO: Validar estilos CSS (para pruebas de diseño)
 * Ejemplo: Entonces el elemento "heroButton" debe tener los estilos:
 *   | property          | value           |
 *   | background-color  | rgb(0, 123, 255)|
 *   | border-radius     | 4px             |
 */
Then('el elemento {string} debe tener los estilos:', async function(elementId, dataTable) {
  const styles = {};
  const rows = dataTable.hashes();
  
  for (const row of rows) {
    styles[row.property] = row.value;
  }
  
  await this.currentPage.validateStyles(elementId, styles);
  console.log(`✓ Estilos validados para "${elementId}"`, styles);
});

/**
 * STEP GENÉRICO: Cambiar viewport (responsive design)
 * Ejemplos:
 *   - Dado el usuario está en un dispositivo "mobile"
 *   - Dado el viewport es de 375x667 píxeles
 */
Given(/^el (?:usuario está en un dispositivo|viewport es de) "?([^"]*)"?$/, async function(deviceOrSize) {
  const devices = {
    'mobile': { width: 375, height: 667 },
    'tablet': { width: 768, height: 1024 },
    'desktop': { width: 1920, height: 1080 },
    'mobile-landscape': { width: 667, height: 375 }
  };

  if (devices[deviceOrSize]) {
    const { width, height } = devices[deviceOrSize];
    await this.currentPage.setViewport(width, height);
  } else if (deviceOrSize.includes('x')) {
    const [width, height] = deviceOrSize.split('x').map(Number);
    await this.currentPage.setViewport(width, height);
  }
  
  console.log(`📱 Viewport cambiado a: ${deviceOrSize}`);
});

/**
 * STEP GENÉRICO: Tomar screenshot
 * Ejemplo: Entonces se toma un screenshot llamado "home-page-mobile"
 */
Then('se toma un screenshot llamado {string}', async function(screenshotName) {
  await this.currentPage.takeScreenshot(screenshotName);
  console.log(`📸 Screenshot guardado: ${screenshotName}`);
});

/**
 * STEP GENÉRICO: Validar URL
 * Ejemplo: Entonces la URL debe contener "/productos"
 */
Then('la URL debe {string} {string}', async function(condition, value) {
  const currentUrl = this.page.url();
  
  switch(condition) {
    case 'contener':
      if (!currentUrl.includes(value)) {
        throw new Error(`URL "${currentUrl}" no contiene "${value}"`);
      }
      break;
    case 'ser':
      if (currentUrl !== value) {
        throw new Error(`URL esperada "${value}", actual "${currentUrl}"`);
      }
      break;
    case 'empezar con':
      if (!currentUrl.startsWith(value)) {
        throw new Error(`URL "${currentUrl}" no empieza con "${value}"`);
      }
      break;
  }
  
  console.log(`✓ Validación URL: ${condition} "${value}"`);
});

/**
 * STEP GENÉRICO: Scroll
 * Ejemplos:
 *   - Cuando el usuario hace scroll hasta el elemento "footer"
 *   - Cuando el usuario hace scroll hacia abajo 500 píxeles
 */
When(/^el usuario hace scroll (?:hasta el elemento|hacia abajo) "?([^"]*)"?$/, async function(targetOrPixels) {
  if (isNaN(targetOrPixels)) {
    // Es un selector de elemento
    const element = this.currentPage.getElement(targetOrPixels);
    await element.scrollIntoViewIfNeeded();
  } else {
    // Es una cantidad de píxeles
    await this.page.evaluate((pixels) => {
      window.scrollBy(0, pixels);
    }, Number(targetOrPixels));
  }
});

/**
 * STEP GENÉRICO: Validar conteo de elementos
 * Ejemplo: Entonces debe haber 12 elementos "productCard"
 */
Then('debe haber {int} elemento(s) {string}', async function(count, elementId) {
  await this.currentPage.validate('elemento', elementId, 'tener count', count.toString());
});

/**
 * STEP GENÉRICO: Validar texto visible en la página
 * Ejemplo: Entonces la página debe contener el texto "Bienvenido"
 */
Then('la página debe contener el texto {string}', async function(text) {
  const content = await this.page.textContent('body');
  if (!content.includes(text)) {
    throw new Error(`Texto "${text}" no encontrado en la página`);
  }
});

/**
 * STEP GENÉRICO: Recargar página
 * Ejemplo: Cuando el usuario recarga la página
 */
When('el usuario recarga la página', async function() {
  await this.page.reload();
});

/**
 * STEP GENÉRICO: Navegar hacia atrás/adelante
 * Ejemplos:
 *   - Cuando el usuario navega hacia atrás
 *   - Cuando el usuario navega hacia adelante
 */
When('el usuario navega hacia {string}', async function(direction) {
  if (direction === 'atrás') {
    await this.page.goBack();
  } else if (direction === 'adelante') {
    await this.page.goForward();
  }
});
