/**
 * World.js - Clase World personalizada
 * Permite compartir estado entre steps
 * Similar al contexto de Cypress
 */

import { World as CucumberWorld } from '@cucumber/cucumber';

export class World extends CucumberWorld {
  constructor(options) {
    super(options);
    
    // Variables compartidas entre steps
    this.page = null;           // Instancia de la página de Playwright
    this.context = null;        // Contexto del browser
    this.currentPage = null;    // Instancia del POM actual
    this.currentPageName = null; // Nombre del POM actual
    this.testData = {};         // Datos de prueba compartidos
    this.screenshots = [];      // Screenshots capturados
  }

  /**
   * Guardar datos de prueba para usar en otros steps
   */
  setTestData(key, value) {
    this.testData[key] = value;
  }

  /**
   * Obtener datos de prueba guardados
   */
  getTestData(key) {
    return this.testData[key];
  }

  /**
   * Adjuntar información al reporte
   */
  async attachInfo(message, type = 'text/plain') {
    await this.attach(message, type);
  }
}
