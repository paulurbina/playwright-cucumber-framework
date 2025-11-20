# language: es

Característica: Validación de Interacciones de Usuario - E-commerce
  Como usuario del sitio e-commerce
  Quiero poder interactuar con los elementos de la página
  Para realizar compras y navegar por el sitio

  Antecedentes:
    Dado la configuración del POM ha sido inicializada para "HomePage"
    Y el usuario ingresa a la página "home"

  @functional @search
  Escenario: Buscar un producto usando el buscador
    Cuando el usuario escribe en el campo "searchInput" con el valor "laptop"
    Y el usuario hace clic en el botón "searchButton"
    Y el usuario espera 2 segundos
    Entonces la URL debe "contener" "/search"
    Y la página debe contener el texto "laptop"

  @functional @cart
  Escenario: Agregar producto al carrito desde la página principal
    Cuando el usuario hace clic en el botón "addToCartBtn"
    Y el usuario espera 1 segundos
    Entonces el elemento "cartBadge" debe "estar visible"
    Y el elemento "cartBadge" debe "contener texto" "1"

  @functional @navigation
  Escenario: Navegar por el menú principal
    Cuando el usuario hace clic en el link "productsLink"
    Y el usuario espera 2 segundos
    Entonces la URL debe "contener" "/products"
    Y el elemento "productsGrid" debe "estar visible"

  @functional @forms
  Escenario: Suscribirse al newsletter
    Cuando el usuario hace scroll hasta el elemento "footer"
    Y el usuario escribe en el campo "newsletterInput" con el valor "test@example.com"
    Y el usuario hace clic en el botón "subscribeButton"
    Y el usuario espera 2 segundos
    Entonces la página debe contener el texto "Suscripción exitosa"

  @functional @filters
  Escenario: Aplicar filtros de productos
    Cuando el usuario hace clic en el link "productsLink"
    Y el usuario espera 2 segundos
    Y el usuario selecciona en el dropdown "categoryFilter" con el valor "Electronics"
    Y el usuario hace clic en el botón "applyFiltersBtn"
    Y el usuario espera 2 segundos
    Entonces la URL debe "contener" "category=Electronics"

  @functional @multi-step
  Esquema del escenario: Buscar diferentes categorías de productos
    Cuando el usuario escribe en el campo "searchInput" con el valor "<producto>"
    Y el usuario hace clic en el botón "searchButton"
    Y el usuario espera 2 segundos
    Entonces la URL debe "contener" "/search"
    Y la página debe contener el texto "<producto>"

    Ejemplos:
      | producto    |
      | laptop      |
      | phone       |
      | tablet      |
      | headphones  |
