# Instagram Clone — React + Vite

Clon web de Instagram desarrollado con React, consumiendo imágenes de gatos desde [The Cat API](https://thecatapi.com/).

---

## Diseño de Figma utilizado como referencia

**Instagram Modern Web Design** — [Ver en Figma](https://www.figma.com/community/file/1004033523744290376)

El diseño implementado sigue la estética oscura (dark mode) del Figma: fondo azul marino profundo, sidebar izquierdo con perfil y navegación, sección de Stories con avatares circulares con degradado, feed tipo grilla "Trending" y modal de detalle de publicación.

---

## Cómo ejecutar el proyecto

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`.

---

## Organización del proyecto

```
src/
├── componentes/       # Componentes React reutilizables
│   ├── Header.jsx
│   ├── Sidebar.jsx
│   ├── Stories.jsx
│   ├── Feed.jsx
│   ├── PostCard.jsx
│   ├── PostModal.jsx
│   └── PerfilUsuario.jsx
├── datos/
│   └── user.js        # Datos del usuario emulado y datos simulados
├── estilos/           # Archivos CSS por componente
│   ├── Header.css
│   ├── Sidebar.css
│   ├── Stories.css
│   ├── Feed.css
│   ├── PostCard.css
│   ├── PostModal.css
│   └── PerfilUsuario.css
├── servicios/
│   └── apiGatos.js    # Función de consumo de The Cat API con Axios
├── App.jsx            # Componente raíz, manejo de estado global y navegación
├── App.css            # Estilos del layout principal
├── index.css          # Reset y estilos globales
└── main.jsx           # Punto de entrada de React
```

---

## Componentes creados y su responsabilidad

### `Header`
Barra superior fija de la aplicación. Muestra el logo de Instagram, un campo de búsqueda y los botones de acción (configuración, cámara, mensajes y nuevo post). Recibe `onNavigate` y `vistaActual` como props para permitir la navegación.

**Por qué existe:** Toda red social tiene una barra de navegación superior persistente. Separarlo en su propio componente permite reutilizarlo y mantenerlo independiente del contenido.

### `Sidebar`
Panel lateral izquierdo. Muestra el avatar y datos del usuario logueado (nombre, username, seguidores, likes) y los ítems de navegación (Home, Explore, Reels, IGTV, Notification). Recibe `vistaActual` y `onNavigate` como props.

**Por qué existe:** El sidebar es una unidad visual y funcional independiente. Contiene toda la navegación principal y el resumen del perfil, por lo que tiene sentido aislarlo.

### `Stories`
Sección de stories con avatares circulares con borde degradado. Muestra los usuarios simulados del array `storiesUsers` importado desde `datos/user.js`.

**Por qué existe:** Las stories son una sección visualmente diferenciada del feed. Separarla facilita su mantenimiento y posible extensión futura.

### `Feed`
Contenedor del feed principal. Renderiza el título "TRENDING" y la grilla de publicaciones. Recibe `posts` (array de publicaciones) y `onSeleccionar` (función para abrir el modal) como props. Muestra un spinner de carga mientras los posts no están disponibles.

**Por qué existe:** El feed es la sección central de la app. Separarlo de `App.jsx` mantiene el componente raíz limpio y delega la responsabilidad de renderizar publicaciones.

### `PostCard`
Tarjeta individual de publicación dentro del feed. Muestra la imagen del gato, un overlay con botones de like, comentario y compartir al hacer hover, y el footer con avatar y username del autor. Recibe `post` y `onSeleccionar` como props. Maneja su propio estado de `liked` con `useState`.

**Por qué existe:** Cada publicación es una unidad reutilizable con su propio estado (like). Componentizarla permite que el `Feed` la renderice dinámicamente con `.map()` sin repetir código.

### `PostModal`
Modal de visualización detallada de una publicación. Se abre al hacer click en cualquier `PostCard`. Muestra imagen ampliada, datos del usuario, caption, comentarios simulados, botones de interacción (like, comentario, compartir, guardar), contador de likes y un input para agregar comentarios. Recibe `post` y `onCerrar` como props. Maneja estados propios: `liked`, `likes`, `guardado`, `comentario`, `comentarios`.

**Por qué existe:** La visualización individual de una publicación requiere una capa de UI separada (modal) con lógica propia. Aislarlo evita contaminar el `Feed` o el `App` con esa complejidad.

### `PerfilUsuario`
Vista de perfil del usuario logueado. Muestra avatar, nombre, username, estadísticas (publicaciones, seguidores, seguidos), biografía, botones de editar perfil y configuración, y una grilla de publicaciones con tres tabs (Publicaciones, Guardados, Etiquetados). Recibe `posts` y `onSeleccionar` como props. Maneja el estado `tabActiva` con `useState`.

**Por qué existe:** El perfil es una vista completamente diferente al feed. Tiene su propia estructura visual y lógica de tabs, por lo que merece su propio componente.

---

## Comunicación entre componentes mediante props

```
App
├── Header        ← onNavigate, vistaActual
├── Sidebar       ← vistaActual, onNavigate
├── Stories       (sin props, usa datos importados directamente)
├── Feed          ← posts, onSeleccionar
│   └── PostCard  ← post, onSeleccionar
├── PostModal     ← post, onCerrar
└── PerfilUsuario ← posts, onSeleccionar
```

El estado global (`posts`, `postSeleccionado`, `vistaActual`) vive en `App.jsx` y se pasa hacia abajo mediante props. Los componentes hijos notifican cambios hacia arriba mediante funciones callback (`onSeleccionar`, `onNavigate`, `onCerrar`).

---

## Hooks utilizados

| Hook | Dónde | Para qué |
|------|-------|----------|
| `useState` | `App.jsx` | Guardar el array de posts, el post seleccionado y la vista activa |
| `useEffect` | `App.jsx` | Ejecutar la petición a la API al montar el componente |
| `useState` | `PostCard.jsx` | Manejar el estado de like individual de cada tarjeta |
| `useState` | `PostModal.jsx` | Manejar liked, likes, guardado, comentario y lista de comentarios |
| `useState` | `PerfilUsuario.jsx` | Manejar la tab activa del perfil |

---

## Consumo de API

Se utiliza **The Cat API** (`https://api.thecatapi.com/v1/images/search`) con Axios.

```js
// src/servicios/apiGatos.js
import axios from "axios"

export const getCats = async (limit = 12) => {
  const response = await axios.get("https://api.thecatapi.com/v1/images/search", {
    params: { limit }
  })
  return response.data
}
```

En `App.jsx`, el `useEffect` llama a `getCats(12)` al montar el componente y enriquece cada imagen con datos simulados (avatar, username, caption, likes, fecha) antes de guardarlos en el estado con `setPosts`.

---

## Visualización individual de publicaciones

Se resolvió mediante un **modal (ventana emergente)**. Al hacer click en cualquier `PostCard` del feed o en cualquier imagen del perfil, se llama a `onSeleccionar(post)`, que actualiza el estado `postSeleccionado` en `App.jsx`. Cuando ese estado no es `null`, se renderiza el componente `PostModal` con el post seleccionado. Al cerrar el modal (click en la X o en el backdrop), se llama a `onCerrar()` que setea `postSeleccionado` a `null`.

El modal muestra: imagen ampliada, nombre de usuario, avatar, fecha, caption, comentarios simulados, botones de like/comentario/compartir/guardar, contador de likes y un input para agregar comentarios nuevos.

---

## Perfil de usuario emulado

El perfil está definido en `src/datos/user.js` como un objeto JavaScript con los campos: `nombre`, `username`, `followers`, `following`, `posts`, `bio`, `avatar` y `verificado`. No hay sistema de login ni registro.

El componente `PerfilUsuario` consume estos datos directamente mediante importación. Las publicaciones del perfil son las mismas imágenes cargadas desde la API, mostrando que el usuario "publicó" esas fotos.

**Datos mostrados en el perfil:**
- Foto de perfil con borde degradado
- Nombre completo y username
- Badge de verificado
- Cantidad de publicaciones, seguidores y seguidos
- Biografía breve
- Botón de editar perfil y configuración
- Grilla de publicaciones con tabs (Publicaciones / Guardados / Etiquetados)

---

## Estados para selección de publicaciones y navegación

| Estado | Tipo | Descripción |
|--------|------|-------------|
| `posts` | Array | Lista de publicaciones cargadas desde la API |
| `postSeleccionado` | Object / null | Publicación actualmente abierta en el modal |
| `vistaActual` | String | Vista activa: `"feed"` o `"perfil"` |

La navegación entre feed y perfil se maneja cambiando `vistaActual` mediante la función `handleNavegar`, que también limpia `postSeleccionado` al cambiar de vista.

---

## Repositorio

[https://github.com/Eske555/Tp06EFSI]

---

## Instrucciones de ejecución

```bash
# 1. Clonar o descargar el repositorio
# 2. Instalar dependencias
npm install

# 3. Iniciar en modo desarrollo
npm run dev

# 4. Abrir en el navegador
# http://localhost:5173
```