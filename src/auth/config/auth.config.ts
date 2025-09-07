export interface AuthConfiguration {
  authType: 'simple' | 'complex';
  userTable: {
    name: string;
    primaryKey: string;
    usernameField: string;
    emailField?: string;
    passwordField: string;
    statusField?: string;
    createdAtField?: string;
    updatedAtField?: string;
  };
  roleTable?: {
    name: string;
    primaryKey: string;
    nameField: string;
    descriptionField?: string;
    statusField?: string;
  };
  userRoleTable?: {
    name: string;
    userKeyField: string;
    roleKeyField: string;
    statusField?: string;
  };
  profileTable?: {
    name: string;
    primaryKey: string;
    userKeyField: string;
    nameFields: string[];
    emailField?: string;
  };
}

export const AUTH_CONFIG: AuthConfiguration = {
  authType: 'complex',
  userTable: {
    name: 'usuarios',
    primaryKey: 'id_usuario',
    usernameField: 'nombre_email',
    
    passwordField: 'password',
    statusField: 'estado',
    createdAtField: 'fecha',
    
  },
  roleTable: {
    name: 'roles',
    primaryKey: 'id_rol',
    nameField: 'nombre',
    descriptionField: 'descripcion',
    statusField: 'estado',
  },
  userRoleTable: {
    name: 'personas_roles',
    userKeyField: 'id_persona',
    roleKeyField: 'id_rol',
    statusField: 'estado',
  },
  profileTable: {
    name: 'personas',
    primaryKey: 'id_persona',
    userKeyField: 'id_persona',
    nameFields: ['nombre', 'paterno', 'materno'],
    emailField: 'email',
  },
};

// Valores por defecto para campos faltantes
export const AUTH_DEFAULTS = {
  STATUS_ACTIVE: 'S', // Cambia según tu base de datos ('active', '1', 'S', etc.)
  STATUS_INACTIVE: 'N',
  DEFAULT_ROLE_ID: 4,
  PASSWORD_SALT_ROUNDS: 12,
  JWT_EXPIRES_IN: '15m',
  REFRESH_TOKEN_EXPIRES_IN: '7d',
};