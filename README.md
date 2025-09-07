# pg-nestjs-backend

Generated NestJS Backend with POSTGRESQL support

## 📋 Descripción

Este proyecto ha sido generado automáticamente usando el generador de backends NestJS.
Incluye una API REST completa con soporte para POSTGRESQL.

## 🚀 Características

- ✅ **NestJS Framework** - Framework moderno y escalable
- ✅ **TypeORM** - ORM robusto para POSTGRESQL
- ✅ **Swagger Documentation** - Documentación automática de API
- ✅ **Class Validation** - Validación automática de DTOs
- ✅ **Exception Filters** - Manejo centralizado de errores
- ✅ **Logging Interceptor** - Logging automático de requests
- ✅ **Environment Config** - Configuración basada en variables de entorno
- ✅ **JWT Authentication** - Sistema de autenticación listo para usar
- ✅ **CORS Support** - Configuración de CORS incluida
- ✅ **Testing Setup** - Configuración básica de tests

## 🏗️ Estructura del Proyecto

```
src/
├── modules/              # Módulos generados por tabla
│   ├── [table-name]/
│   │   ├── entities/     # Entidades TypeORM
│   │   ├── dto/          # Data Transfer Objects
│   │   ├── [table].controller.ts
│   │   ├── [table].service.ts
│   │   └── [table].module.ts
├── common/               # Componentes compartidos
│   ├── filters/          # Exception filters
│   ├── interceptors/     # Interceptors
│   ├── middleware/       # Middleware personalizados
│   └── pipes/            # Validation pipes
├── config/               # Configuraciones
│   ├── app.config.ts
│   └── database.config.ts
├── utils/                # Utilidades
├── app.module.ts         # Módulo principal
└── main.ts               # Punto de entrada
```

## 🛠️ Instalación

### Prerrequisitos

- Node.js (v18 o superior)
- npm o yarn
- POSTGRESQL (corriendo localmente o remoto)

### Pasos de instalación

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Configurar variables de entorno:**
   ```bash
   cp .env.example .env
   ```

3. **Configurar base de datos en `.env`:**
   ```env
   DB_HOST=localhost
   DB_PORT=5432
   DB_USERNAME=postgres
   DB_PASSWORD=tu_contraseña
   DB_DATABASE=db_automation
   ```

4. **Ejecutar en modo desarrollo:**
   ```bash
   npm run start:dev
   ```

## 📊 Base de Datos

### Configuración POSTGRESQL

El proyecto está configurado para trabajar con POSTGRESQL. Asegúrate de tener POSTGRESQL instalado y corriendo.

#### Conexión:
- **Host:** localhost
- **Puerto:** 5432
- **Usuario:** postgres
- **Base de datos:** db_automation

### Sincronización

En desarrollo, TypeORM sincronizará automáticamente el esquema.
En producción, se recomienda usar migraciones.

## 🚀 Scripts Disponibles

```bash
# Desarrollo
npm run start:dev          # Modo desarrollo con hot reload
npm run start:debug        # Modo debug

# Producción
npm run build              # Compilar proyecto
npm run start:prod         # Ejecutar en producción

# Testing
npm run test               # Tests unitarios
npm run test:e2e           # Tests end-to-end
npm run test:cov           # Coverage de tests

# Linting
npm run lint               # Ejecutar ESLint
npm run lint:fix           # Corregir errores de linting automáticamente
```

## 📚 Documentación API

Una vez ejecutando el proyecto, la documentación Swagger estará disponible en:

**http://localhost:3000/api/docs**

## 🔧 Configuración

### Variables de Entorno

| Variable | Descripción | Valor por defecto |
|----------|-------------|-------------------|
| `DB_HOST` | Host de la base de datos | localhost |
| `DB_PORT` | Puerto de la base de datos | 5432 |
| `DB_USERNAME` | Usuario de la base de datos | postgres |
| `DB_PASSWORD` | Contraseña de la base de datos | - |
| `DB_DATABASE` | Nombre de la base de datos | db_automation |
| `PORT` | Puerto del servidor | 3000 |
| `NODE_ENV` | Entorno de ejecución | development |
| `JWT_SECRET` | Secreto para JWT | - |

### Configuración de CORS

Por defecto, CORS está habilitado para todos los orígenes (`*`).
Modifica `CORS_ORIGIN` en tu `.env` para producción.

## 🔒 Autenticación

El proyecto incluye configuración básica para JWT:
- Secreto configurable via `JWT_SECRET`
- Tiempo de expiración via `JWT_EXPIRES_IN`

## 🧪 Testing

### Tests Unitarios
```bash
npm run test
```

### Tests E2E
```bash
npm run test:e2e
```

### Coverage
```bash
npm run test:cov
```

## 📦 Producción

### Build
```bash
npm run build
```

### Ejecutar
```bash
npm run start:prod
```

### Consideraciones de Producción

1. **Variables de entorno:** Configura todas las variables necesarias
2. **Base de datos:** Usa migraciones en lugar de sincronización
3. **Secretos:** Cambia `JWT_SECRET` por uno seguro
4. **CORS:** Configura orígenes específicos
5. **Logging:** Ajusta el nivel de logging según necesidades

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una branch para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la branch (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para más detalles.

## 🛠️ Generado con

- [NestJS](https://nestjs.com/) - Framework de Node.js
- [TypeORM](https://typeorm.io/) - ORM para TypeScript
- [POSTGRESQL](https://postgresql.org/) - Base de datos
- [Swagger](https://swagger.io/) - Documentación de API

---

**Proyecto generado automáticamente el 6/9/2025**