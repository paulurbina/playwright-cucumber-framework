# language: es

Característica: Validación de Diseño Responsive - E-commerce
  Como usuario del sitio
  Quiero que la página se vea correctamente en diferentes dispositivos
  Para tener una buena experiencia de usuario

  Antecedentes:
    Dado la configuración del POM ha sido inicializada para "HomePage"

  @responsive @mobile @design
  Escenario: Validar diseño responsive en móvil
    Dado el usuario está en un dispositivo "mobile"
    Cuando el usuario ingresa a la página "home"
    Entonces el botón "menuButton" debe "estar visible"
    Y el link "productsLink" debe "no estar visible"
    Y el elemento "logo" debe "estar visible"
    Y el elemento "searchInput" debe "estar visible"
    Y se toma un screenshot llamado "home-mobile"

  @responsive @tablet @design
  Escenario: Validar diseño responsive en tablet
    Dado el usuario está en un dispositivo "tablet"
    Cuando el usuario ingresa a la página "home"
    Entonces el botón "menuButton" debe "no estar visible"
    Y el link "productsLink" debe "estar visible"
    Y el elemento "productsGrid" debe "estar visible"
    Y se toma un screenshot llamado "home-tablet"

  @responsive @desktop @design
  Escenario: Validar diseño responsive en desktop
    Dado el usuario está en un dispositivo "desktop"
    Cuando el usuario ingresa a la página "home"
    Entonces el botón "menuButton" debe "no estar visible"
    Y el link "productsLink" debe "estar visible"
    Y el elemento "heroTitle" debe "estar visible"
    Y el elemento "footer" debe "estar visible"
    Y se toma un screenshot llamado "home-desktop"

  @responsive @design @multi-device
  Esquema del escenario: Validar elementos comunes en diferentes dispositivos
    Dado el usuario está en un dispositivo "<dispositivo>"
    Cuando el usuario ingresa a la página "home"
    Entonces el elemento "logo" debe "estar visible"
    Y el elemento "cartIcon" debe "estar visible"
    Y el elemento "searchInput" debe "estar visible"

    Ejemplos:
      | dispositivo       |
      | mobile            |
      | tablet            |
      | desktop           |
      | mobile-landscape  |
