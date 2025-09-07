# 🔐 **CONFIGURACIÓN COMPLETA DEL SISTEMA JWT**

## 📋 **Resumen de Configuración Detectada**

### **🎯 Tipo de Sistema:** **COMPLEJO** (con roles)

### **📊 Tablas Detectadas:**
- **👤 Usuarios:** `usuarios`
- **🏷️ Roles:** `personas_roles`
- **🔗 Usuario-Rol:** `personas_roles`
- **📝 Perfil:** `personas`

---

## ⚠️ **CONFIGURACIÓN MANUAL REQUERIDA**

> **IMPORTANTE:** El sistema generado es una plantilla base que requiere configuración manual según tu estructura específica de base de datos.

### **🔧 Pasos de Configuración Obligatorios:**

#### **1. Configurar AUTH_CONFIG**
```typescript
// src/auth/config/auth.config.ts

export const AUTH_CONFIG: AuthConfiguration = {
  authType: 'complex',
  userTable: {
    name: 'usuarios',
    primaryKey: 'id_usuario',
    usernameField: 'nombre_email',
    passwordField: 'password',
    // emailField: undefined, // No detectado
    statusField: 'estado',
  },
  // ... resto de configuración
};
```

#### **2. Ajustar AUTH_DEFAULTS**
```typescript
export const AUTH_DEFAULTS = {
  STATUS_ACTIVE: 'S', // 🔧 CAMBIAR según tu BD: 'active', '1', 'S', etc.
  STATUS_INACTIVE: 'N',
  DEFAULT_ROLE_ID: 1, // 🔧 CAMBIAR por ID de rol por defecto
  PASSWORD_SALT_ROUNDS: 12,
  JWT_EXPIRES_IN: '15m',
  REFRESH_TOKEN_EXPIRES_IN: '7d',
};
```

#### **3. Configurar RegisterDto**

El DTO de registro necesita ajustes según campos obligatorios:

```typescript
// src/auth/dto/register.dto.ts

export class RegisterDto {
  @IsString()
  @IsNotEmpty()
  username: string;

  @IsString()
  @MinLength(6)
  password: string;

  // 🔧 AGREGAR campos obligatorios de tu tabla usuarios:
  
  // Ejemplos de campos que podrían ser obligatorios en tu tabla:
  // id_persona?: number;     // Si usuarios referencia a personas
  // tipo?: number;           // Si hay tipos de usuario
  // fecha?: Date;            // Si se requiere fecha de creación
  // observacion?: string;    // Si hay campo de observaciones
  // fecha_finalizacion?: Date; // Si hay expiración de cuenta
  
  // 🔧 Revisa tu tabla 'usuarios' y agrega campos obligatorios aquí
  
  // 🔧 AGREGAR campos de perfil si aplica:
  
  // Campos detectados en tabla de perfil 'personas':
  // paterno?: string;
  // materno?: string;
  // nombre?: string;
  // email?: string;
  
  // Estructura de perfil sugerida:
  profile?: {
    paterno?: string;
    materno?: string;
    nombre?: string;
    email?: string;
  };
}
```

#### **4. Configurar método register() en AuthService**

El método está deshabilitado intencionalmente. Descomenta y configura:

```typescript
// src/auth/auth.service.ts - método register()

async register(registerDto: RegisterDto): Promise<AuthResponse> {
  try {
    // 1. Verificaciones existentes (ya configurado)
    
    // 2. Hash password (ya configurado)
    
    // 3. 🔧 CONFIGURAR: Crear datos de usuario
    const userData = {
      [AUTH_CONFIG.userTable.usernameField]: registerDto.username,
      [AUTH_CONFIG.userTable.passwordField]: hashedPassword,
      
      // 🚨 AGREGAR campos obligatorios:
      
      // 🚨 AGREGAR campos obligatorios según tu tabla 'usuarios':
      // id_persona: registerDto.id_persona, // Si es FK obligatoria
      // tipo: 1, // Si tienes tipos de usuario
      // fecha: new Date(), // Si fecha es obligatoria
      // estado: AUTH_DEFAULTS.STATUS_ACTIVE, // Si estado es obligatorio
      // observacion: '', // Si observacion es obligatorio
      
      // Campos detectados automáticamente:
      [AUTH_CONFIG.userTable.statusField]: AUTH_DEFAULTS.STATUS_ACTIVE,
      [AUTH_CONFIG.userTable.createdAtField]: new Date(),
    };

    // 4. 🔧 CONFIGURAR: Crear perfil si aplica
    
    // if (AUTH_CONFIG.profileTable && registerDto.profile) {
    //   try {
    //     const profileData = {
    //       [AUTH_CONFIG.profileTable.userKeyField]: user[AUTH_CONFIG.userTable.primaryKey],
    //       ...registerDto.profile,
    //       // 🚨 AGREGAR campos obligatorios de tabla 'personas':
    //       // id_localidad: 1, // Si es obligatorio
    //       // id_emision_cedula: 1, // Si es obligatorio
    //       // etc...
    //     };
    //     await this.personasService.create(profileData);
    //   } catch (error) {
    //     console.warn('Could not create profile:', error);
    //   }
    // }

    // 5. 🔧 CONFIGURAR: Asignar roles por defecto
    
    // if (AUTH_CONFIG.userRoleTable) {
    //   try {
    //     const userRoleData = {
    //       [AUTH_CONFIG.userRoleTable.userKeyField]: user[AUTH_CONFIG.userTable.primaryKey],
    //       [AUTH_CONFIG.userRoleTable.roleKeyField]: AUTH_DEFAULTS.DEFAULT_ROLE_ID,
    //       
    //       // 🚨 AGREGAR otros campos obligatorios si los hay
    //     };
    //     await this.personasRolesService.create(userRoleData);
    //   } catch (error) {
    //     console.warn('Could not assign default role:', error);
    //   }
    // }

    // 6. Login automático (ya configurado)
    return this.login({
      username: registerDto.username,
      password: registerDto.password,
    });
  } catch (error) {
    console.error('Error registering user:', error);
    throw new BadRequestException('Error al registrar usuario: ' + error.message);
  }
}
```

---

## 🗂️ **ESTRUCTURA DE CAMPOS DETECTADA**

### **📋 Tabla de Usuarios: `usuarios`**

| Campo Detectado | Tipo | Obligatorio | Configuración |
|----------------|------|-------------|---------------|
| **id_usuario** | number | ✅ PK | Auto-generado |
| **nombre_email** | string | ✅ | Campo de login |
| **password** | string | ✅ | Hash automático |
| email | - | ❌ | No detectado |
| **estado** | string | ❌ | Estado usuario |

**⚠️ Campos adicionales que podrían ser obligatorios:**

- `id_persona` (si usuarios referencia tabla personas)
- `tipo` (si hay clasificación de usuarios)
- `fecha` (si fecha de creación es obligatoria)
- `observacion` (si campo observación es obligatorio)
- `fecha_finalizacion` (si hay expiración de cuenta)

**💡 Tip:** Revisa tu tabla `usuarios` en la base de datos para identificar campos obligatorios (NOT NULL).


### **🏷️ Tabla de Roles: `personas_roles`**

| Campo | Tipo | Descripción |
|-------|------|-------------|
| **id_persona_rol** | number | ID del rol |
| **name** | string | Nombre del rol |




### **📝 Tabla de Perfil: `personas`**

| Campo | Tipo | Descripción |
|-------|------|-------------|
| **id_persona** | number | ID del perfil |
| **[object Object]** | number | FK a usuarios |
| **paterno** | string | Campo de nombre |
| **materno** | string | Campo de nombre |
| **nombre** | string | Campo de nombre |
| **email** | string | Email del perfil |


---

## 🧪 **GUÍA DE TESTING**

### **1. Test de Login**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "tu_usuario_existente",
    "password": "tu_contraseña"
  }'
```

### **2. Test de Endpoint Protegido**
```bash
curl -X GET http://localhost:3000/api/auth/profile \
  -H "Authorization: Bearer TU_ACCESS_TOKEN"
```

### **3. Variables de Entorno Requeridas**
```env
# JWT Configuration
JWT_SECRET=tu-clave-secreta-muy-larga-y-segura-minimo-32-caracteres
JWT_EXPIRES_IN=15m
REFRESH_TOKEN_EXPIRES_IN=7d

# Database Configuration
DB_TYPE=postgresql
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=tu_usuario
DB_PASSWORD=tu_contraseña
DB_DATABASE=db_automation
```

---

## 🚨 **ERRORES COMUNES Y SOLUCIONES**

### **Error: "Property does not exist"**
**Causa:** Tipos TypeScript estrictos vs propiedades dinámicas  
**Solución:** Ya solucionado con `ExtendedUser` interface

### **Error: "Property 'X' is missing"**
**Causa:** DTO requiere campos obligatorios no configurados  
**Solución:** Agregar campos obligatorios al RegisterDto

### **Error: "Cannot find service"**
**Causa:** Servicios no importados correctamente  
**Solución:** Verificar imports en auth.module.ts

---

## 📈 **PRÓXIMOS PASOS**

1. ✅ **Configurar AUTH_CONFIG** con campos correctos
2. ✅ **Ajustar RegisterDto** con campos obligatorios
3. ✅ **Implementar método register()** completo
4. ✅ **Probar endpoints** básicos
5. ✅ **Configurar roles** si aplica
6. ✅ **Agregar validaciones** adicionales
7. ✅ **Implementar middleware** personalizado si es necesario

---

## 🎯 **RESULTADO FINAL**

Una vez configurado correctamente, tendrás:

- 🔐 **Autenticación JWT** completa
- 👥 **Sistema de roles** (si aplica)
- 🛡️ **Guards y decoradores** funcionales
- 📚 **Swagger integrado** con documentación
- 🔄 **Refresh tokens** automáticos
- ⚙️ **Configuración flexible** para tu BD específica

**¡El sistema está diseñado para ser adaptable a cualquier estructura de base de datos!**
