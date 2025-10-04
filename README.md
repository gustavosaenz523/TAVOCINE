# CineReact 🎬

Aplicación web de catálogo de películas construida con React + TypeScript. Consume la API pública de SampleAPIs y presenta una interfaz moderna estilo Netflix/Disney.

## Características

- Búsqueda por título en tiempo real
- Cambio de categorías (comedy, action-adventure, drama, horror, romance, animation)
- Paginación client-side
- Tarjetas con póster, año y resumen
- Modal con detalles: año, géneros, director, actores, duración, calificación y sinopsis
- Diseño responsive y tema oscuro

## Tecnologías

- React 19 + TypeScript
- Axios para peticiones HTTP
- Create React App (react-scripts)
- CSS tradicional organizado por secciones en `src/Styles`

## Estructura

- `src/index.tsx`: punto de entrada
- `src/App.tsx`: estado global, carga de datos, filtros y layout
- `src/components/`: `Header`, `SearchBarc`, `MovieList`, `MovieCard`, `MovieDetails`, `paginatio`
- `src/utils/api.tsx`: cliente Axios y tipos `Movie`
- `src/Styles/`: estilos por sección

## Ejecutar en desarrollo

1. Instalar dependencias
   ```bash
   npm install
   ```
2. Iniciar
   ```bash
   npm start
   ```
3. Abrir `http://localhost:3000`

## Build de producción

```bash
npm run build
```

## API utilizada

`https://api.sampleapis.com/movies/{category}`

Los campos varían por categoría. La app normaliza título, año (`year`/`releaseDate`), sinopsis (`plot`/`description`), géneros, director, reparto, duración y calificación cuando están disponibles.

## Notas

- Algunas imágenes pueden no estar disponibles o usar `http`; la app fuerza `https` y muestra un placeholder si falla la carga.
- La categoría inicial es `comedy`. Puedes cambiarla desde el header.
- Algunos datos como el año, sinopsis tampoco pueden estar disponibles.
