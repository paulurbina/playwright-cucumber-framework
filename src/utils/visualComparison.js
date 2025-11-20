/**
 * visualComparison.js - Utilidades para comparación visual
 * Útil para pruebas de diseño y regresión visual
 */

import { expect } from '@playwright/test';
import { readFileSync } from 'fs';

/**
 * Comparar screenshot con una baseline
 * @param {Page} page - Instancia de la página
 * @param {string} name - Nombre del screenshot
 * @param {object} options - Opciones adicionales
 */
export async function compareScreenshot(page, name, options = {}) {
  const screenshot = await page.screenshot({
    fullPage: options.fullPage || true,
    ...options
  });

  // Playwright tiene comparación visual integrada
  expect(screenshot).toMatchSnapshot(`${name}.png`, {
    threshold: options.threshold || 0.2, // 20% de diferencia permitida
    maxDiffPixels: options.maxDiffPixels || 100
  });
}

/**
 * Comparar un elemento específico con baseline
 * @param {Locator} element - Elemento a comparar
 * @param {string} name - Nombre del screenshot
 */
export async function compareElement(element, name, options = {}) {
  const screenshot = await element.screenshot();
  
  expect(screenshot).toMatchSnapshot(`${name}-element.png`, {
    threshold: options.threshold || 0.2,
    maxDiffPixels: options.maxDiffPixels || 50
  });
}

/**
 * Validar que una imagen se haya cargado correctamente
 * @param {Page} page - Instancia de la página
 * @param {string} selector - Selector de la imagen
 */
export async function validateImageLoaded(page, selector) {
  const image = page.locator(selector);
  
  // Esperar a que la imagen esté visible
  await expect(image).toBeVisible();
  
  // Verificar que tiene atributo src
  await expect(image).toHaveAttribute('src');
  
  // Verificar que la imagen se cargó (naturalWidth > 0)
  const isLoaded = await image.evaluate((img) => {
    return img.complete && img.naturalWidth > 0;
  });
  
  expect(isLoaded).toBe(true);
}

/**
 * Obtener métricas de performance de una página
 * @param {Page} page - Instancia de la página
 */
export async function getPerformanceMetrics(page) {
  const metrics = await page.evaluate(() => {
    const timing = performance.timing;
    const navigation = performance.getEntriesByType('navigation')[0];
    
    return {
      // Tiempos de carga
      domContentLoaded: timing.domContentLoadedEventEnd - timing.navigationStart,
      loadComplete: timing.loadEventEnd - timing.navigationStart,
      
      // Core Web Vitals
      firstPaint: navigation?.responseStart - navigation?.fetchStart,
      domInteractive: timing.domInteractive - timing.navigationStart,
      
      // Recursos
      resourceCount: performance.getEntriesByType('resource').length
    };
  });
  
  return metrics;
}

/**
 * Validar que los estilos CSS no hayan cambiado
 * @param {Page} page - Instancia de la página
 * @param {string} selector - Selector del elemento
 * @param {object} expectedStyles - Estilos esperados
 */
export async function validateCSSRegression(page, selector, expectedStyles) {
  const element = page.locator(selector);
  
  for (const [property, expectedValue] of Object.entries(expectedStyles)) {
    const actualValue = await element.evaluate((el, prop) => {
      return window.getComputedStyle(el).getPropertyValue(prop);
    }, property);
    
    if (actualValue !== expectedValue) {
      throw new Error(
        `Regresión CSS detectada en ${selector}.\n` +
        `Propiedad: ${property}\n` +
        `Esperado: ${expectedValue}\n` +
        `Actual: ${actualValue}`
      );
    }
  }
}

/**
 * Generar un reporte de accesibilidad básico
 * @param {Page} page - Instancia de la página
 */
export async function getAccessibilityIssues(page) {
  const issues = await page.evaluate(() => {
    const problems = [];
    
    // Verificar imágenes sin alt
    const images = document.querySelectorAll('img');
    images.forEach((img, index) => {
      if (!img.alt) {
        problems.push({
          type: 'missing-alt',
          element: `img[src="${img.src}"]`,
          message: 'Imagen sin atributo alt'
        });
      }
    });
    
    // Verificar enlaces sin texto
    const links = document.querySelectorAll('a');
    links.forEach((link) => {
      if (!link.textContent.trim() && !link.getAttribute('aria-label')) {
        problems.push({
          type: 'empty-link',
          element: `a[href="${link.href}"]`,
          message: 'Enlace sin texto visible'
        });
      }
    });
    
    // Verificar contraste de colores (simplificado)
    const buttons = document.querySelectorAll('button');
    buttons.forEach((button) => {
      const styles = window.getComputedStyle(button);
      const bgColor = styles.backgroundColor;
      const color = styles.color;
      
      // Aquí podrías implementar cálculo de contraste real
      if (bgColor === color) {
        problems.push({
          type: 'poor-contrast',
          element: button.textContent.trim(),
          message: 'Posible problema de contraste'
        });
      }
    });
    
    return problems;
  });
  
  return issues;
}
