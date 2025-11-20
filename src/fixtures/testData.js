/**
 * testData.js - Datos de prueba centralizados
 * Similar a cypress/fixtures/data.js
 */

export const testData = {
  // URLs por ambiente
  urls: {
    dev: 'https://dev.example-ecommerce.com',
    staging: 'https://staging.example-ecommerce.com',
    prod: 'https://www.example-ecommerce.com'
  },

  // Usuarios de prueba
  users: {
    admin: {
      username: 'admin@example.com',
      password: 'Admin123!'
    },
    customer: {
      username: 'customer@example.com',
      password: 'Customer123!'
    },
    guest: {
      username: 'guest@example.com',
      password: 'Guest123!'
    }
  },

  // Productos de prueba
  products: {
    laptop: {
      name: 'Laptop Dell Inspiron',
      price: 1299.99,
      category: 'Electronics'
    },
    phone: {
      name: 'iPhone 15 Pro',
      price: 999.99,
      category: 'Electronics'
    }
  },

  // Viewports para pruebas responsive
  viewports: {
    mobile: { width: 375, height: 667, name: 'iPhone SE' },
    tablet: { width: 768, height: 1024, name: 'iPad' },
    desktop: { width: 1920, height: 1080, name: 'Desktop HD' },
    'mobile-landscape': { width: 667, height: 375, name: 'iPhone SE Landscape' }
  },

  // Colores del tema (para validaciones de diseño)
  theme: {
    primary: 'rgb(0, 123, 255)',
    secondary: 'rgb(108, 117, 125)',
    success: 'rgb(40, 167, 69)',
    danger: 'rgb(220, 53, 69)',
    warning: 'rgb(255, 193, 7)',
    info: 'rgb(23, 162, 184)',
    light: 'rgb(248, 249, 250)',
    dark: 'rgb(52, 58, 64)',
    white: 'rgb(255, 255, 255)',
    black: 'rgb(0, 0, 0)'
  },

  // Tiempos de espera
  timeouts: {
    short: 1,
    medium: 3,
    long: 5,
    veryLong: 10
  }
};

/**
 * Obtener URL según el ambiente
 */
export function getBaseUrl(env = 'dev') {
  return testData.urls[env] || testData.urls.dev;
}

/**
 * Obtener usuario según el rol
 */
export function getUser(role = 'customer') {
  return testData.users[role] || testData.users.customer;
}

/**
 * Obtener viewport según el dispositivo
 */
export function getViewport(device = 'desktop') {
  return testData.viewports[device] || testData.viewports.desktop;
}
