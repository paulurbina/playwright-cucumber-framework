/**
 * HomePage - Page Object Model para la página principal de e-commerce
 * Extiende de BasePage (herencia)
 * 
 * Define los elementos específicos y puede sobrescribir métodos si es necesario
 */

import { BasePage } from './BasePage.js';

export class HomePage extends BasePage {
  constructor(page) {
    // Definir elementos específicos de la página
    // Similar a los elements en e2e.03-woocommerce.pom.js
    const elements = {
      // Header
      logo: 'header .logo',
      searchInput: 'input[type="search"]',
      searchButton: 'button[type="submit"]',
      cartIcon: '.cart-icon',
      cartBadge: '.cart-badge',
      loginButton: 'a[href*="login"]',
      menuButton: '.menu-toggle',
      
      // Navigation
      homeLink: 'nav a[href="/"]',
      productsLink: 'nav a[href*="products"]',
      categoriesDropdown: '.categories-dropdown',
      categoryItem: '.category-item',
      
      // Hero Section
      heroTitle: '.hero-section h1',
      heroSubtitle: '.hero-section p',
      heroButton: '.hero-section button',
      heroImage: '.hero-section img',
      
      // Products Grid
      productsGrid: '.products-grid',
      productCard: '.product-card',
      productImage: '.product-card img',
      productTitle: '.product-card h3',
      productPrice: '.product-card .price',
      productOldPrice: '.product-card .old-price',
      productDiscount: '.product-card .discount',
      addToCartBtn: '.product-card .add-to-cart',
      
      // Filters
      filterSection: '.filters-section',
      priceFilter: 'input[name="price"]',
      categoryFilter: 'select[name="category"]',
      brandFilter: 'input[name="brand"]',
      applyFiltersBtn: 'button.apply-filters',
      clearFiltersBtn: 'button.clear-filters',
      
      // Footer
      footer: 'footer',
      footerLinks: 'footer a',
      newsletterInput: 'input[name="email"]',
      subscribeButton: 'button.subscribe',
      socialIcons: '.social-icons a'
    };

    super(page, elements);
    this.baseUrl = process.env.BASE_URL || 'https://www.example-ecommerce.com';
  }

  /**
   * Navegar a la página principal
   */
  async goToHome() {
    await this.navigate(this.baseUrl);
  }

  /**
   * Buscar un producto
   * @param {string} productName - Nombre del producto a buscar
   */
  async searchProduct(productName) {
    await this.sendAction('escribe', 'campo', 'searchInput', productName);
    await this.sendAction('hace clic', 'botón', 'searchButton');
  }

  /**
   * Agregar producto al carrito desde la grilla
   * @param {number} index - Índice del producto (0-based)
   */
  async addProductToCart(index = 0) {
    const products = this.page.locator(this.elements.productCard);
    await products.nth(index).locator(this.elements.addToCartBtn).click();
  }

  /**
   * Validar que el header tiene el diseño correcto
   * Ejemplo de validación de diseño específica
   */
  async validateHeaderDesign() {
    const headerStyles = {
      'background-color': 'rgb(255, 255, 255)',
      'position': 'sticky',
      'box-shadow': 'rgba(0, 0, 0, 0.1) 0px 2px 4px'
    };
    
    await this.validateStyles('logo', headerStyles);
  }

  /**
   * Validar diseño responsive del menú
   * @param {string} device - mobile, tablet, desktop
   */
  async validateResponsiveMenu(device) {
    const viewports = {
      'mobile': { width: 375, height: 667 },
      'tablet': { width: 768, height: 1024 },
      'desktop': { width: 1920, height: 1080 }
    };

    await this.setViewport(viewports[device].width, viewports[device].height);
    
    // En mobile, el menú hamburguesa debe estar visible
    if (device === 'mobile') {
      await this.validate('botón', 'menuButton', 'estar visible');
      await this.validate('link', 'productsLink', 'no estar visible');
    } else {
      await this.validate('botón', 'menuButton', 'no estar visible');
      await this.validate('link', 'productsLink', 'estar visible');
    }
  }

  /**
   * Obtener el número de productos en el carrito
   */
  async getCartCount() {
    const badge = this.getElement('cartBadge');
    const text = await badge.textContent();
    return parseInt(text);
  }

  /**
   * Validar colores del tema
   */
  async validateThemeColors() {
    await this.validate('elemento', 'heroButton', 'tener color', 'rgb(255, 255, 255)');
    await this.validate('elemento', 'heroButton', 'tener fondo', 'rgb(0, 123, 255)');
  }
}
