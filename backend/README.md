# API de Testimonios

## Configuración

1. Instalar dependencias:
```bash
npm install
```

2. Configurar variables de entorno en `.env`:
```
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=testimonios_db
DB_PORT=3306
```

3. Importar la base de datos en phpMyAdmin:
   - Abre phpMyAdmin
   - Importa el archivo `database.sql`

4. Iniciar servidor de desarrollo:
```bash
npm run dev
```

## Endpoints API

- `GET /api/testimonios` - Obtener todos los testimonios
- `GET /api/testimonios/:id` - Obtener un testimonio por ID
- `POST /api/testimonios` - Crear un nuevo testimonio
- `PUT /api/testimonios/:id` - Actualizar un testimonio
- `DELETE /api/testimonios/:id` - Eliminar un testimonio

## Ejemplo de JSON para crear testimonio

```json
{
  "nombre": "Juan Pérez",
  "pais": "Argentina",
  "imagen": "juan",
  "cargo": "Desarrollador Full Stack",
  "empresa": "Tech Company",
  "testimonio": "Excelente curso que cambió mi vida profesional."
}
```
