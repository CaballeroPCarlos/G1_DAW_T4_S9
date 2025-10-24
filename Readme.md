# ☕ Proyecto: Aplicación móvil híbrida en Android con WebView

El objetivo del proyecto es desarrollar un **MVC** que emule un carrito de compras en Android, con las siguientes funcionalidades:

* **Búsqueda y selección de productos:** Los usuarios pueden buscar y seleccionar productos para agregarlos a su carrito.
* **Eliminación de productos:** Los usuarios pueden eliminar productos del carrito si cambian de opinión.
* **Visualización de productos:** Debe existir una interfaz clara y atractiva que muestre todos los productos disponibles con imágenes, precios y descripciones.

---

## Requisitos previos

Se trabajará en [Android Studio](https://developer.android.com/studio?hl=es-419) con las siguientes características:

* Tipo de actividad: Empty Views Activity
* Lenguaje: Java
* Minimum SDK: API 26
* Build configuration: Kotlin DSL

En `build.gradle` (Module: app), agregar:

```gradle
dependencies {
    implementation("androidx.webkit:webkit:1.9.0")
}
```

En `AndroidManifest.xml`, agregar el permiso de Internet **antes de** la etiqueta `<application>`:

```xml
<uses-permission android:name="android.permission.INTERNET" />
```

Se usará **Visual Studio Code (VS Code)** para editar los archivos HTML, CSS y JavaScript de la aplicación híbrida.

Dentro del proyecto, crear la carpeta `assets` en:

* Vista Android: `app/assets`
* Vista Project: `app/src/main/assets`

y colocar los siguientes archivos:

```
- index.html
- styles.css
- script.js
```