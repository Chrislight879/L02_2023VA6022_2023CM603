###RUTAS Y COMO USAR LOS FILTROS:

### Usuarios
- `GET /usuarios` (filtros: `?nombre=`, `?apellido=`, `?rol=`)
- `GET /usuarios/:id`
- `POST /usuarios`
- `PUT /usuarios/:id`
- `DELETE /usuarios/:id`

### Publicaciones
- `GET /publicaciones` (filtro: `?usuarioId=`)
- `GET /publicaciones/:id`
- `POST /publicaciones`
- `PUT /publicaciones/:id`
- `DELETE /publicaciones/:id`
- `GET /publicaciones/top/:n` (top N publicaciones con más comentarios)

### Comentarios
- `GET /comentarios` (filtros: `?publicacionId=` y/o `?usuarioId=`)
- `GET /comentarios/:id`
- `POST /comentarios`
- `PUT /comentarios/:id`
- `DELETE /comentarios/:id`
