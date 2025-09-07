# 🔐 Sistema de Autenticación JWT

## Configuración Detectada

- **Tipo de autenticación**: Completa con roles
- **Tabla de usuarios**: `usuarios`
- **Tabla de roles**: `personas_roles`
- **Tabla de relación usuario-rol**: `personas_roles`
- **Tabla de perfil**: `personas`

## Variables de Entorno Requeridas

```env
# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-here
JWT_EXPIRES_IN=15m
REFRESH_TOKEN_EXPIRES_IN=7d

# Database Configuration
DB_TYPE=postgresql
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=your-username
DB_PASSWORD=your-password
DB_NAME=your-database-name
```

## Endpoints de Autenticación

### 🔑 Login
```
POST /auth/login
Content-Type: application/json

{
  "username": "your-username",
  "password": "your-password"
}
```

### 📝 Register
```
POST /auth/register
Content-Type: application/json

{
  "username": "new-username",
  "password": "new-password",
  "email": "email@example.com",
  "profile": {
    // Campos adicionales del perfil
  }
}
```

### 👤 Profile
```
GET /auth/profile
Authorization: Bearer your-jwt-token
```

### 🔄 Refresh Token
```
POST /auth/refresh
Content-Type: application/json

{
  "refresh_token": "your-refresh-token"
}
```

## Protección de Endpoints

### Protección básica con JWT:
```typescript
@UseGuards(JwtAuthGuard)
@Get()
protectedEndpoint() {
  return 'This endpoint requires authentication';
}
```

### Protección basada en roles:
```typescript
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(1, 2) // Solo roles con ID 1 o 2
@Get()
adminOnlyEndpoint() {
  return 'This endpoint requires specific roles';
}
```

## Configuración Personalizada

El sistema detectó automáticamente la estructura de tu base de datos. Si necesitas ajustar la configuración, modifica el archivo:

`src/auth/config/auth.config.ts`

## Pruebas con Swagger

Una vez que ejecutes el proyecto, puedes probar todos los endpoints en:
`http://localhost:3000/api/docs`

El sistema incluye documentación automática de Swagger con ejemplos de uso.
