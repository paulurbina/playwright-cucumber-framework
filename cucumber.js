/**
 * Configuración de Cucumber para Playwright
 * Similar a cypress.config.js pero para Cucumber
 */

export default {
  // Patrón para encontrar archivos .feature
  paths: ['features/**/*.feature'],
  
  // Directorio donde están los step definitions
  import: ['src/steps/**/*.js', 'src/support/**/*.js'],
  
  // Formato de los reportes
  format: [
    'progress-bar',
    'html:reports/cucumber-report.html',
    'json:reports/cucumber-report.json',
    'junit:reports/cucumber-report.xml'
  ],
  
  // Opciones para los steps
  formatOptions: {
    snippetInterface: 'async-await'
  },
  
  // Paralelización
  parallel: 1,
  
  // Publicar resultados
  publish: false,
  
  // Reintento de tests fallidos
  retry: 0,
  
  // Timeout por step
  timeout: 30000,
  
  // Lenguaje de los .feature files
  language: 'es'
};
