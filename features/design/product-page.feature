# language: es

Característica: Validación de Página de Producto - E-commerce
  Como usuario del e-commerce
  Quiero visualizar correctamente los detalles de un producto
  Para tomar una decisión de compra informada

  Antecedentes:
    Dado la configuración del POM ha sido inicializada para "ProductPage"

  @product @design @desktop
  Escenario: Validar diseño de página de producto en desktop
    Dado el usuario está en un dispositivo "desktop"
    Cuando el usuario ingresa a la página "home"
    Entonces el elemento "productTitle" debe "estar visible"
    Y el elemento "productPrice" debe "estar visible"
    Y el elemento "mainImage" debe "estar visible"
    Y el elemento "addToCartButton" debe "estar visible"
    Y el elemento "addToCartButton" debe "estar habilitado"
    Y el elemento "productDescription" debe "estar visible"

  @product @responsive @mobile
  Escenario: Validar página de producto en móvil
    Dado el usuario está en un dispositivo "mobile"
    Cuando el usuario ingresa a la página "home"
    Entonces el elemento "productTitle" debe "estar visible"
    Y el elemento "productPrice" debe "estar visible"
    Y el elemento "addToCartButton" debe "estar visible"
    Y se toma un screenshot llamado "product-mobile"

  @product @interactions
  Escenario: Seleccionar opciones del producto
    Dado el usuario está en un dispositivo "desktop"
    Cuando el usuario ingresa a la página "home"
    Y el usuario selecciona en el dropdown "sizeSelector" con el valor "M"
    Y el usuario hace clic en el botón "quantityIncrease"
    Y el usuario espera 1 segundos
    Entonces el campo "quantityInput" debe "tener valor" "2"

  @product @cart
  Escenario: Agregar producto al carrito
    Cuando el usuario ingresa a la página "home"
    Y el usuario hace clic en el botón "addToCartButton"
    Y el usuario espera 2 segundos
    Entonces el elemento "successMessage" debe "estar visible"
    Y el elemento "successMessage" debe "contener texto" "Producto agregado al carrito"

  @product @tabs
  Escenario: Navegar entre pestañas de información
    Cuando el usuario ingresa a la página "home"
    Y el usuario hace clic en el botón "specificationsTab"
    Y el usuario espera 1 segundos
    Entonces el elemento "tabContent" debe "estar visible"
    Cuando el usuario hace clic en el botón "reviewsTab"
    Y el usuario espera 1 segundos
    Entonces el elemento "tabContent" debe "estar visible"

  @product @gallery
  Escenario: Interactuar con la galería de imágenes
    Cuando el usuario ingresa a la página "home"
    Entonces el elemento "mainImage" debe "estar visible"
    Y debe haber 4 elementos "thumbnailImages"
    Cuando el usuario hace clic en el elemento "thumbnailImages"
    Entonces el elemento "mainImage" debe "estar visible"

  @product @design @colors
  Escenario: Validar colores y estilos del botón "Agregar al carrito"
    Cuando el usuario ingresa a la página "home"
    Entonces el elemento "addToCartButton" debe "tener fondo" "rgb(0, 123, 255)"
    Y el elemento "addToCartButton" debe "tener color" "rgb(255, 255, 255)"

  @product @responsive @multi-device
  Esquema del escenario: Validar elementos clave en diferentes dispositivos
    Dado el usuario está en un dispositivo "<dispositivo>"
    Cuando el usuario ingresa a la página "home"
    Entonces el elemento "productTitle" debe "estar visible"
    Y el elemento "productPrice" debe "estar visible"
    Y el elemento "addToCartButton" debe "estar visible"
    Y se toma un screenshot llamado "product-<dispositivo>"

    Ejemplos:
      | dispositivo       |
      | mobile            |
      | tablet            |
      | desktop           |

  @product @wishlist
  Escenario: Agregar producto a lista de deseos
    Cuando el usuario ingresa a la página "home"
    Y el usuario hace clic en el botón "addToWishlistButton"
    Y el usuario espera 2 segundos
    Entonces el elemento "successMessage" debe "estar visible"

  @product @share
  Escenario: Compartir producto
    Cuando el usuario ingresa a la página "home"
    Y el usuario hace clic en el botón "shareButton"
    Y el usuario espera 1 segundos
    Entonces la página debe contener el texto "Compartir"
