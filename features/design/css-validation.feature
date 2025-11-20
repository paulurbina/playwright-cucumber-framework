# language: es

Característica: Validación de Estilos CSS y Colores - E-commerce
  Como diseñador del sitio
  Quiero validar que los estilos CSS se apliquen correctamente
  Para mantener la consistencia visual del sitio

  Antecedentes:
    Dado la configuración del POM ha sido inicializada para "HomePage"
    Y el usuario ingresa a la página "home"

  @design @css @colors
  Escenario: Validar colores del botón principal
    Entonces el elemento "heroButton" debe "tener color" "rgb(255, 255, 255)"
    Y el elemento "heroButton" debe "tener fondo" "rgb(0, 123, 255)"
    Y el elemento "heroButton" debe "tener CSS" "border-radius: 4px"

  @design @css @styles
  Escenario: Validar múltiples estilos CSS del header
    Entonces el elemento "logo" debe tener los estilos:
      | property         | value              |
      | display          | block              |
      | position         | relative           |

  @design @typography
  Escenario: Validar tipografía del título principal
    Entonces el elemento "heroTitle" debe "tener CSS" "font-family: Arial, sans-serif"
    Y el elemento "heroTitle" debe "tener CSS" "font-weight: 700"
    Y el elemento "heroTitle" debe "estar visible"

  @design @spacing
  Escenario: Validar espaciado de elementos
    Entonces el elemento "productsGrid" debe "estar visible"
    Y debe haber 12 elementos "productCard"

  @design @hover-states
  Escenario: Validar estados hover de botones
    Cuando el usuario hace hover en el elemento "heroButton"
    Entonces el elemento "heroButton" debe "estar visible"
    Y el elemento "heroButton" debe "estar habilitado"

  @design @images
  Escenario: Validar que las imágenes cargan correctamente
    Entonces el elemento "heroImage" debe "estar visible"
    Y el elemento "logo" debe "estar visible"
    Y debe haber 12 elementos "productImage"
