# PetZone – Tienda en línea (simulación funcional)

## Cómo usarla
1. Descomprime la carpeta y abre `index.html` en un navegador moderno (Chrome, Edge, Firefox, Safari). No requiere servidor ni instalación.
2. Tienda: Inicio, Catálogo (pestañas por categoría, búsqueda, orden por precio o nombre y filtro de disponibles), Carrito, Compra, Confirmación y Nosotros.
3. Administración: abre `admin.html` (enlace "Administración" del menú).
   - Productos: cambia precio, existencias y descripción y pulsa **Guardar**.
   - Pedidos: consulta los pedidos y cambia su estado (Pendiente, Pagado, Enviado, Entregado, Cancelado).
   - **Restaurar datos de ejemplo** borra pedidos y cambios.

## Estructura
- `index.html` / `admin.html`: estructura de las páginas.
- `css/styles.css`: diseño y colores (variables al inicio: azul oscuro, verde suave, crema).
- `js/data.js`: los 12 productos, 4 categorías y reglas de envío.
- `js/store.js`: almacenamiento (localStorage) y cálculo de totales.
- `js/shop.js`: catálogo, carrito, validación y pedidos. `js/admin.js`: panel de administración.
- `assets/logo.svg`: logotipo.

## Cómo modificar
- Productos iniciales, categorías y envío: edita `js/data.js` (envío: $60, gratis desde $800).
- Fotografías: guarda la imagen en `assets/` y escribe su ruta en el campo `img` del producto; sin foto se muestra un ícono.
- Colores: variables `:root` en `css/styles.css`. Textos de empresa y contacto: sección "nosotros" de `index.html`.
- Si ya abriste la tienda, los datos de `data.js` no se recargan por sí solos: usa "Restaurar datos de ejemplo".

## Límites (según el alcance)
Datos guardados solo en el navegador de cada equipo (localStorage); sin pagos ni envíos reales; el panel de administración no tiene contraseña. Para publicar la tienda se necesitaría una base de datos y acceso protegido (mejora futura a consultar con PetZone).