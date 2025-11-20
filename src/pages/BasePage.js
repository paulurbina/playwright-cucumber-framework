/**
 * BasePage - Clase base para Page Object Model
 * Equivalente a main.pom.js del proyecto Cypress
 * 
 * Contiene métodos genéricos reutilizables para todas las páginas
 */

import { expect } from '@playwright/test';

export class BasePage {
  constructor(page, elements = {}) {
    this.page = page;
    this.elements = elements;
    this.timeout = 30000;
  }

  /**
   * Obtener un elemento definido en el POM
   * @param {string} elementId - ID del elemento en el objeto elements
   */
  getElement(elementId) {
    if (!this.elements[elementId]) {
      throw new Error(`Elemento "${elementId}" no encontrado en el POM`);
    }
    return this.page.locator(this.elements[elementId]);
  }

  /**
   * Navegar a una URL
   * @param {string} url - URL a visitar
   */
  async navigate(url) {
    await this.page.goto(url, { waitUntil: 'domcontentloaded' });
  }

  /**
   * Acción genérica - CLAVE para evitar stepDefinitions repetitivos
   * Mapea acciones del lenguaje Gherkin a métodos de Playwright
   */
  async sendAction(action, elementType, elementId, value = null) {
    const element = this.getElement(elementId);

    // Mapeo de acciones
    const actionMap = {
      'hace clic': async () => await element.click(),
      'hace doble clic': async () => await element.dblclick(),
      'hace clic derecho': async () => await element.click({ button: 'right' }),
      'escribe': async () => await element.fill(value),
      'escribe lentamente': async () => await element.type(value, { delay: 100 }),
      'limpia': async () => await element.clear(),
      'selecciona': async () => await element.selectOption(value),
      'marca': async () => await element.check(),
      'desmarca': async () => await element.uncheck(),
      'hace hover': async () => await element.hover(),
      'presiona': async () => await this.page.keyboard.press(value),
      'sube archivo': async () => await element.setInputFiles(value),
      'arrastra': async () => {
        const target = this.getElement(value);
        await element.dragTo(target);
      }
    };

    if (!actionMap[action]) {
      throw new Error(`Acción "${action}" no soportada`);
    }

    await actionMap[action]();
  }

  /**
   * Validación genérica de elementos
   * Similar a _validate() del proyecto Cypress
   */
  async validate(elementType, elementId, condition, expectedValue = null) {
    const element = this.getElement(elementId);

    // Mapeo de condiciones/assertions
    const conditionMap = {
      'estar visible': async () => await expect(element).toBeVisible(),
      'no estar visible': async () => await expect(element).toBeHidden(),
      'estar habilitado': async () => await expect(element).toBeEnabled(),
      'estar deshabilitado': async () => await expect(element).toBeDisabled(),
      'contener texto': async () => await expect(element).toContainText(expectedValue),
      'tener texto': async () => await expect(element).toHaveText(expectedValue),
      'tener valor': async () => await expect(element).toHaveValue(expectedValue),
      'tener atributo': async () => await expect(element).toHaveAttribute(expectedValue.split(':')[0], expectedValue.split(':')[1]),
      'tener clase': async () => await expect(element).toHaveClass(new RegExp(expectedValue)),
      'no tener clase': async () => await expect(element).not.toHaveClass(new RegExp(expectedValue)),
      'tener CSS': async () => {
        const [property, value] = expectedValue.split(':').map(s => s.trim());
        await expect(element).toHaveCSS(property, value);
      },
      'tener color': async () => {
        await expect(element).toHaveCSS('color', expectedValue);
      },
      'tener fondo': async () => {
        await expect(element).toHaveCSS('background-color', expectedValue);
      },
      'tener tamaño': async () => {
        const box = await element.boundingBox();
        const [width, height] = expectedValue.split('x').map(Number);
        expect(box.width).toBe(width);
        expect(box.height).toBe(height);
      },
      'tener ancho': async () => {
        const box = await element.boundingBox();
        expect(box.width).toBe(Number(expectedValue));
      },
      'tener alto': async () => {
        const box = await element.boundingBox();
        expect(box.height).toBe(Number(expectedValue));
      },
      'estar marcado': async () => await expect(element).toBeChecked(),
      'no estar marcado': async () => await expect(element).not.toBeChecked(),
      'existir': async () => await expect(element).toHaveCount(1),
      'no existir': async () => await expect(element).toHaveCount(0),
      'tener count': async () => await expect(element).toHaveCount(Number(expectedValue))
    };

    if (!conditionMap[condition]) {
      throw new Error(`Condición "${condition}" no soportada`);
    }

    await conditionMap[condition]();
  }

  /**
   * Esperar un tiempo determinado
   * @param {number} seconds - Segundos a esperar
   */
  async wait(seconds) {
    await this.page.waitForTimeout(seconds * 1000);
  }

  /**
   * Validar estilos CSS de un elemento
   * Útil para pruebas de diseño
   */
  async validateStyles(elementId, expectedStyles) {
    const element = this.getElement(elementId);
    
    for (const [property, value] of Object.entries(expectedStyles)) {
      await expect(element).toHaveCSS(property, value);
    }
  }

  /**
   * Validar responsive design
   * Cambiar el viewport y validar elementos
   */
  async setViewport(width, height) {
    await this.page.setViewportSize({ width, height });
  }

  /**
   * Tomar screenshot para comparación visual
   */
  async takeScreenshot(name) {
    await this.page.screenshot({ 
      path: `screenshots/${name}.png`,
      fullPage: true 
    });
  }

  /**
   * Obtener estilos computados de un elemento
   */
  async getComputedStyles(elementId, properties) {
    const element = this.getElement(elementId);
    const styles = {};
    
    for (const prop of properties) {
      const value = await element.evaluate((el, property) => {
        return window.getComputedStyle(el).getPropertyValue(property);
      }, prop);
      styles[prop] = value;
    }
    
    return styles;
  }
}
