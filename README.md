# 🚗 Hot Wheels Tracker

Aplicación web para rastrear tu colección de Hot Wheels. Permite agregar, editar, eliminar, buscar y filtrar tu colección con una interfaz visual tipo tarjetas.

![Estado](https://img.shields.io/badge/estado-activo-brightgreen)
![Backend](https://img.shields.io/badge/backend-NestJS-red)
![DB](https://img.shields.io/badge/db-PostgreSQL-blue)
![ORM](https://img.shields.io/badge/orm-Prisma-teal)

---

## Características

- Tarjetas visuales con imagen, estado, precio, año y color
- Estadísticas en tiempo real (total, tengo, buscando, vendido, valor invertido)
- Búsqueda por nombre o serie (en tiempo real)
- Filtros por estado: Tengo / Buscando / Vendido
- Crear, editar y eliminar Hot Wheels
- Notas opcionales por modelo
- Tema oscuro estilo racing

---

## Stack tecnológico

| Capa | Tecnología |
|------|-----------|
| Frontend | HTML + CSS + JavaScript (vanilla) |
| Backend | NestJS + TypeScript |
| Base de datos | PostgreSQL 16 |
| ORM | Prisma |
| Infraestructura | Docker + Docker Compose |

---

## Estructura del proyecto

```
hotwheels-traker/
├── docker-compose.yml        # PostgreSQL en Docker
├── .env                      # Variables de entorno (no se sube a git)
├── .env.example              # Plantilla de variables de entorno
├── seed.mjs                  # Script para cargar datos de ejemplo
├── backend/
│   ├── prisma/
│   │   └── schema.prisma     # Modelo de datos
│   ├── src/
│   │   ├── main.ts
│   │   ├── app.module.ts
│   │   ├── prisma/           # PrismaService global
│   │   └── hotwheels/        # Módulo CRUD completo
│   ├── package.json
│   └── tsconfig.json
└── frontend/
    ├── index.html
    ├── styles.css
    └── app.js
```

---

## Requisitos previos

Asegúrate de tener instalado:

- [Node.js](https://nodejs.org/) v18 o superior
- [Docker](https://www.docker.com/) y Docker Compose
- npm

---

## Puesta en marcha

### 1. Clonar el repositorio

```bash
git clone https://github.com/TU_USUARIO/hotwheels-tracker.git
cd hotwheels-tracker
```

### 2. Configurar variables de entorno

Copia la plantilla y edita los valores si lo deseas:

```bash
cp .env.example .env
```

Contenido del `.env`:

```env
POSTGRES_USER=hotwheels
POSTGRES_PASSWORD=hotwheels123
POSTGRES_DB=hotwheels_db
DATABASE_URL="postgresql://hotwheels:hotwheels123@localhost:5432/hotwheels_db?schema=public"
PORT=3000
```

### 3. Levantar la base de datos

```bash
docker-compose up -d
```

Verifica que el contenedor esté corriendo:

```bash
docker ps
```

### 4. Instalar dependencias del backend

```bash
cd backend
cp ../.env .env        # Prisma necesita el .env dentro de /backend
npm install
```

### 5. Migrar la base de datos y generar el cliente Prisma

```bash
npx prisma migrate dev --name init
npx prisma generate
```

### 6. Arrancar el backend

```bash
npm run start:dev
```

La API queda disponible en: `http://localhost:3000/api`

### 7. Abrir el frontend

Abre el archivo directamente en tu navegador:

```
frontend/index.html
```

O sírvelo con un servidor estático:

```bash
npx serve ../frontend
```

### 8. (Opcional) Cargar datos de ejemplo

Desde la raíz del proyecto:

```bash
node seed.mjs
```

---

## API REST

Base URL: `http://localhost:3000/api`

| Método | Ruta | Descripción |
|--------|------|-------------|
| `GET` | `/hotwheels` | Listar todos |
| `GET` | `/hotwheels?search=camaro` | Buscar por nombre o serie |
| `GET` | `/hotwheels?estado=TENGO` | Filtrar por estado |
| `GET` | `/hotwheels/stats` | Estadísticas generales |
| `GET` | `/hotwheels/:id` | Obtener uno por ID |
| `POST` | `/hotwheels` | Crear nuevo |
| `PUT` | `/hotwheels/:id` | Actualizar |
| `DELETE` | `/hotwheels/:id` | Eliminar |

### Ejemplo de body para crear / actualizar

```json
{
  "nombre": "Camaro SS",
  "serie": "Muscle Mania",
  "anio": 2023,
  "color": "Rojo llamas",
  "precio": 25.50,
  "estado": "TENGO",
  "imagen": "https://url-de-imagen.com/foto.jpg",
  "notas": "Edición especial aniversario"
}
```

### Estados disponibles

| Valor | Descripción |
|-------|-------------|
| `TENGO` | Ya está en tu colección |
| `BUSCANDO` | La estás buscando |
| `VENDIDO` | La vendiste |

---

## Setup rápido con IA

Si usas un asistente de IA con acceso a terminal (Claude Code, Cursor, Copilot Workspace, etc.), puedes pedirle que levante el proyecto por ti. Solo asegúrate de cumplir estos **requisitos previos manuales**:

1. Tener **Docker** instalado y corriendo
2. Tener **Node.js v18+** instalado
3. Crear el archivo `.env` copiando la plantilla:
   ```bash
   cp .env.example .env
   cp .env backend/.env
   ```

Luego abre la carpeta del proyecto con tu IA y pídele:

> *"Levanta este proyecto siguiendo el README: inicia la base de datos con Docker, instala dependencias, corre las migraciones de Prisma y arranca el backend."*

La IA puede ejecutar todos los pasos restantes de forma autónoma.

---

## Comandos útiles

```bash
# Ver la DB con interfaz gráfica de Prisma
cd backend && npx prisma studio

# Detener la base de datos
docker-compose down

# Detener y eliminar los datos (¡borra todo!)
docker-compose down -v
```
