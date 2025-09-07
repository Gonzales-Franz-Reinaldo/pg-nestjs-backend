// 🔧 TIPOS FLEXIBLES PARA CUALQUIER BASE DE DATOS

export interface UserPayload {
  username: string;
  sub: number | string;
  profile?: ProfileData | null;
  roles?: RoleData[];
}

export interface AuthResponse {
  access_token: string;
  refresh_token: string;
  user: {
    id: number | string;
    username: string;
    
    profile?: ProfileData | null;
    roles?: RoleData[];
  };
}

// 🔧 NUEVO: Tipo extendido para usuarios con propiedades dinámicas
export interface ExtendedUser {
  [key: string]: any; // Permite propiedades dinámicas
  profile?: any | null;
  roles?: any[];
}


export interface ProfileData {
  id: number | string;
  paterno?: string | null;
  materno?: string | null;
  nombre?: string | null;
  email?: string | null;
  phone?: string | null;
}


export interface RoleData {
  id: number | string;
  nombre: string;
  descripcion?: string | null; // AGREGAR: campo descripción
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface RegisterRequest extends LoginRequest {
  
  profile?: Record<string, any>;
}

// 🔧 NUEVO: Configuración de campos para documentación
export interface AuthFieldMapping {
  userTable: {
    name: string;
    primaryKey: string;
    usernameField: string;
    passwordField: string;
    emailField?: string;
    statusField?: string;
  };
  
  roleTable: {
    name: string;
    primaryKey: string;
    nameField: string;
    descriptionField?: string;
  };
  
  profileTable: {
    name: string;
    primaryKey: string;
    userKeyField: string;
    nameFields: string[];
  };
}