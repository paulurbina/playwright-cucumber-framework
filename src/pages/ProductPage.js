/**
 * ProductPage - Page Object Model para la página de productos
 * Extiende de BasePage
 * 
 * Ejemplo de otro POM específico
 */

import { BasePage } from './BasePage.js';

export class ProductPage extends BasePage {
  constructor(page) {
    // Definir elementos específicos de la página de productos
    const elements = {
      // Product Details
      productTitle: '.product-detail h1',
      productDescription: '.product-description',
      productPrice: '.product-price .current',
      productOldPrice: '.product-price .old',
      productDiscount: '.discount-badge',
      productRating: '.product-rating',
      productReviews: '.reviews-count',
      productSKU: '.product-sku',
      productAvailability: '.availability-status',
      
      // Product Options
      sizeSelector: 'select[name="size"]',
      colorSelector: '.color-options input',
      quantityInput: 'input[name="quantity"]',
      quantityIncrease: '.quantity-control .increase',
      quantityDecrease: '.quantity-control .decrease',
      
      // Actions
      addToCartButton: 'button.add-to-cart',
      buyNowButton: 'button.buy-now',
      addToWishlistButton: 'button.add-wishlist',
      shareButton: 'button.share',
      
      // Product Images
      mainImage: '.product-gallery .main-image',
      thumbnailImages: '.product-gallery .thumbnail',
      zoomButton: '.zoom-icon',
      imageGallery: '.product-gallery',
      
      // Tabs
      descriptionTab: 'button[data-tab="description"]',
      specificationsTab: 'button[data-tab="specifications"]',
      reviewsTab: 'button[data-tab="reviews"]',
      tabContent: '.tab-content',
      
      // Related Products
      relatedProductsSection: '.related-products',
      relatedProductCard: '.related-products .product-card',
      
      // Breadcrumb
      breadcrumb: '.breadcrumb',
      breadcrumbHome: '.breadcrumb a[href="/"]',
      breadcrumbCategory: '.breadcrumb .category',
      
      // Messages
      successMessage: '.success-message',
      errorMessage: '.error-message',
      stockWarning: '.stock-warning'
    };

    super(page, elements);
    this.baseUrl = process.env.BASE_URL || 'https://www.example-ecommerce.com';
  }

  /**
   * Navegar a un producto específico por ID
   * @param {string} productId - ID del producto
   */
  async goToProduct(productId) {
    await this.navigate(`${this.baseUrl}/products/${productId}`);
  }

  /**
   * Seleccionar una opción de talla
   * @param {string} size - Talla a seleccionar (ej: "M", "L", "XL")
   */
  async selectSize(size) {
    await this.sendAction('selecciona', 'dropdown', 'sizeSelector', size);
  }

  /**
   * Seleccionar un color
   * @param {string} color - Color a seleccionar
   */
  async selectColor(color) {
    const colorOptions = this.page.locator(this.elements.colorSelector);
    await colorOptions.filter({ hasText: color }).check();
  }

  /**
   * Cambiar cantidad del producto
   * @param {number} quantity - Cantidad deseada
   */
  async setQuantity(quantity) {
    await this.sendAction('escribe', 'campo', 'quantityInput', quantity.toString());
  }

  /**
   * Incrementar cantidad
   */
  async increaseQuantity() {
    await this.sendAction('hace clic', 'botón', 'quantityIncrease');
  }

  /**
   * Decrementar cantidad
   */
  async decreaseQuantity() {
    await this.sendAction('hace clic', 'botón', 'quantityDecrease');
  }

  /**
   * Agregar producto al carrito
   */
  async addToCart() {
    await this.sendAction('hace clic', 'botón', 'addToCartButton');
  }

  /**
   * Cambiar de pestaña
   * @param {string} tabName - Nombre de la pestaña: description, specifications, reviews
   */
  async switchTab(tabName) {
    await this.sendAction('hace clic', 'botón', `${tabName}Tab`);
  }

  /**
   * Obtener el precio actual del producto
   */
  async getCurrentPrice() {
    const priceElement = this.getElement('productPrice');
    const priceText = await priceElement.textContent();
    return parseFloat(priceText.replace(/[^0-9.]/g, ''));
  }

  /**
   * Validar que el producto esté en stock
   */
  async validateInStock() {
    await this.validate('elemento', 'productAvailability', 'contener texto', 'En stock');
  }

  /**
   * Validar diseño de la página de producto
   */
  async validateProductPageDesign() {
    // Validar que los elementos principales estén visibles
    await this.validate('elemento', 'productTitle', 'estar visible');
    await this.validate('elemento', 'productPrice', 'estar visible');
    await this.validate('elemento', 'mainImage', 'estar visible');
    await this.validate('elemento', 'addToCartButton', 'estar visible');
    await this.validate('elemento', 'addToCartButton', 'estar habilitado');
  }

  /**
   * Validar responsive design de la página de producto
   */
  async validateResponsiveProductPage(device) {
    const viewports = {
      'mobile': { width: 375, height: 667 },
      'tablet': { width: 768, height: 1024 },
      'desktop': { width: 1920, height: 1080 }
    };

    await this.setViewport(viewports[device].width, viewports[device].height);

    if (device === 'mobile') {
      // En mobile, la galería debe adaptarse
      await this.validate('elemento', 'imageGallery', 'estar visible');
      // Los thumbnails podrían estar ocultos
    } else {
      // En desktop/tablet, todos los elementos deben estar visibles
      await this.validate('elemento', 'thumbnailImages', 'estar visible');
    }
  }
}
