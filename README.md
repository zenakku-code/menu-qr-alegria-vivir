# Menú QR - Centro de Jubilados Alegría de Vivir

Sistema de menú digital con código QR para el Centro de Jubilados "Alegría de Vivir".

## 🚀 Características

- ✅ Panel de administración completo
- ✅ CRUD de categorías e items del menú
- ✅ Generador de código QR
- ✅ Vista pública del menú optimizada para móviles
- ✅ Personalización de colores y textos
- ✅ Vista previa en tiempo real
- ✅ Diseño minimalista y accesible para adultos mayores

## 📋 Requisitos

- Node.js 20+
- npm

## 🛠️ Instalación

1. Clonar el repositorio:
```bash
git clone https://github.com/tu-usuario/menu-qr-alegria-vivir.git
cd menu-qr-alegria-vivir
```

2. Instalar dependencias:
```bash
npm install
```

3. Configurar variables de entorno:
```bash
# El archivo .env ya está creado con valores por defecto
# Cambiar NEXTAUTH_SECRET en producción
```

4. Crear la base de datos:
```bash
npx prisma migrate dev
```

5. Poblar con datos de ejemplo:
```bash
npm run db:seed
```

## 🎯 Uso

### Desarrollo

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`

### Credenciales de Acceso

- **Email:** admin@alegria.com
- **Contraseña:** admin123

### Rutas Principales

- `/login` - Página de login
- `/dashboard` - Panel de administración
- `/menu` - Gestión del menú
- `/configuracion` - Personalización
- `/m/alegria-de-vivir` - Vista pública del menú

## 🏗️ Tecnologías

- **Framework:** Next.js 14 (App Router)
- **Base de datos:** SQLite con Prisma ORM
- **Autenticación:** NextAuth.js v5
- **Estilos:** CSS Modules
- **QR:** qrcode.react

## 📦 Estructura del Proyecto

```
menu-qr-alegria-vivir/
├── src/
│   ├── app/
│   │   ├── api/          # API endpoints
│   │   ├── dashboard/    # Panel admin
│   │   ├── menu/         # Gestión de menú
│   │   ├── configuracion/# Personalización
│   │   ├── login/        # Autenticación
│   │   └── m/[slug]/     # Vista pública
│   ├── components/       # Componentes reutilizables
│   └── lib/              # Utilidades
├── prisma/
│   ├── schema.prisma     # Modelos de datos
│   └── seed.ts           # Datos de ejemplo
└── public/               # Archivos estáticos
```

## 🚢 Deployment

### Vercel (Recomendado)

1. Crear cuenta en [Vercel](https://vercel.com)
2. Conectar el repositorio de GitHub
3. Configurar variables de entorno
4. Deploy automático

### Variables de Entorno para Producción

```env
DATABASE_URL="tu-url-de-base-de-datos"
NEXTAUTH_SECRET="genera-un-secreto-seguro"
NEXTAUTH_URL="https://tu-dominio.com"
```

## 📝 Licencia

MIT
