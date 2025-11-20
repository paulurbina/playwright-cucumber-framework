/**
 * hooks.js - Configuración de Before/After hooks
 * Gestiona el ciclo de vida del browser y contexto de Playwright
 */

import { Before, After, BeforeAll, AfterAll, Status, setWorldConstructor } from '@cucumber/cucumber';
import { chromium, firefox, webkit } from '@playwright/test';
import { World } from './World.js';

// Configurar el World personalizado
setWorldConstructor(World);

// Variables globales para el browser
let browser;
let browserType;

/**
 * BeforeAll - Se ejecuta UNA vez antes de todos los escenarios
 * Inicializa el browser según la variable de entorno
 */
BeforeAll(async function() {
  const browserName = process.env.BROWSER || 'chromium';
  
  // Seleccionar el tipo de browser
  switch(browserName.toLowerCase()) {
    case 'firefox':
      browserType = firefox;
      break;
    case 'webkit':
      browserType = webkit;
      break;
    default:
      browserType = chromium;
  }

  // Lanzar el browser
  browser = await browserType.launch({
    headless: process.env.HEADLESS !== 'false',
    slowMo: process.env.SLOW_MO ? parseInt(process.env.SLOW_MO) : 0,
    args: ['--start-maximized']
  });

  console.log(`\n🚀 Browser iniciado: ${browserName}`);
});

/**
 * Before - Se ejecuta antes de CADA escenario
 * Crea un nuevo contexto y página para cada test
 */
Before(async function(scenario) {
  // Crear un nuevo contexto (similar a una sesión incógnita)
  this.context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    recordVideo: process.env.VIDEO === 'true' ? { 
      dir: 'videos/',
      size: { width: 1920, height: 1080 }
    } : undefined
  });

  // Crear una nueva página
  this.page = await this.context.newPage();
  
  // Configurar timeout por defecto
  this.page.setDefaultTimeout(30000);
  
  // Log del escenario que comienza
  console.log(`\n📝 Ejecutando: ${scenario.pickle.name}`);
  console.log(`   Tags: ${scenario.pickle.tags.map(t => t.name).join(', ')}`);
});

/**
 * After - Se ejecuta después de CADA escenario
 * Captura screenshots en caso de fallo y limpia recursos
 */
After(async function(scenario) {
  // Si el escenario falló, tomar screenshot
  if (scenario.result.status === Status.FAILED) {
    const screenshot = await this.page.screenshot({ 
      path: `screenshots/failed-${Date.now()}.png`,
      fullPage: true 
    });
    
    // Adjuntar screenshot al reporte
    await this.attach(screenshot, 'image/png');
    
    console.log(`❌ Escenario FALLIDO: ${scenario.pickle.name}`);
  } else {
    console.log(`✅ Escenario EXITOSO: ${scenario.pickle.name}`);
  }

  // Cerrar la página y el contexto
  await this.page?.close();
  await this.context?.close();
});

/**
 * AfterAll - Se ejecuta UNA vez después de todos los escenarios
 * Cierra el browser
 */
AfterAll(async function() {
  await browser?.close();
  console.log('\n🏁 Browser cerrado');
});
