import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsuariosService } from '../modules/usuarios/usuarios.service';
import { PersonasService } from '../modules/personas/personas.service';
import { PersonasRolesService } from '../modules/personas_roles/personas_roles.service';
import { RolesService } from '../modules/roles/roles.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { AUTH_CONFIG, AUTH_DEFAULTS } from './config/auth.config';
import { AuthResponse, UserPayload, ExtendedUser, RoleData } from './interfaces/auth.interfaces';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private readonly usuariosService: UsuariosService,
    private readonly personasService: PersonasService,
    private readonly personasRolesService: PersonasRolesService,
    private readonly rolesService: RolesService,
    private readonly jwtService: JwtService,
  ) {}


  // 🔧: método para obtener roles reales
  async getUserRoles(userId: number): Promise<any[]> {
    try {
      const userRoleRelations = await this.personasRolesService.findAll();
      const userRoleIds = userRoleRelations
        .filter((ur: any) => {
          const isUserMatch = ur[AUTH_CONFIG.userRoleTable.userKeyField] === userId;
          const isActive = ur[AUTH_CONFIG.userRoleTable.statusField] === AUTH_DEFAULTS.STATUS_ACTIVE;
          return isUserMatch && isActive;
        })
        .map((ur: any) => ur[AUTH_CONFIG.userRoleTable.roleKeyField]);

      if (userRoleIds.length > 0) {
        const allRoles = await this.rolesService.findAll();
        return allRoles.filter((r: any) => userRoleIds.includes(r[AUTH_CONFIG.roleTable.primaryKey]));
      }

      return [];
    } catch (error) {
      console.warn('Could not load user roles:', error.message);
      return [];
    }
  }

  async validateUser(usernameOrEmail: string, password: string = ''): Promise<ExtendedUser | null> {
    try {
      // 🔧 MEJORADO: Buscar usuario con tipado flexible
      const users = await this.usuariosService.findAll();
      const user = users.find((u: any) => 
        u[AUTH_CONFIG.userTable.usernameField] === usernameOrEmail ||
        false
      );
      
      if (!user) {
        return null;
      }

      // 🔧 MEJORADO: Verificar contraseña solo si se proporciona
      if (password) {
        const userPassword = user[AUTH_CONFIG.userTable.passwordField];
        if (!userPassword) {
          return null;
        }
        
        const isPasswordValid = await bcrypt.compare(password, userPassword);
        if (!isPasswordValid) {
          return null;
        }
      }

      // Verificar estado del usuario de forma segura
      const userStatus = user[AUTH_CONFIG.userTable.statusField];
      if (userStatus && userStatus !== AUTH_DEFAULTS.STATUS_ACTIVE) {
        return null;
      }

      // 🔧 Crear objeto extendido con tipado flexible
      const extendedUser: ExtendedUser = {
        ...user,
        profile: null,
        roles: []
      };
      
      // 🔧 Obtener información de perfil de forma segura
      
      if (AUTH_CONFIG.profileTable) {
        try {
          const profiles = await this.personasService.findAll();
          const profile = profiles.find((p: any) => 
            p[AUTH_CONFIG.profileTable.userKeyField] === user.id_persona // ✅ USAR id_persona
          );
          if (profile) {
            extendedUser.profile = profile;
          }
        } catch (error) {
          console.warn('Could not load profile:', error.message);
        }
      }

      //  método mejorado para roles
      extendedUser.roles = await this.getUserRoles(user.id_persona);


      // 🔧 SOLUCIONADO: Remover password de forma segura
      const passwordField = AUTH_CONFIG.userTable.passwordField;
      const result = { ...extendedUser };
      if (result[passwordField]) {
        delete result[passwordField];
      }

      return result;
    } catch (error) {
      console.error('Error validating user:', error);
      return null;
    }
  }



  async login(loginDto: LoginDto): Promise<AuthResponse> {
    const user = await this.validateUser(loginDto.username, loginDto.password);
    
    if (!user) {
      throw new UnauthorizedException('Credenciales inválidas o usuario inactivo');
    }

    // Crear roles con estructura correcta
    const rolesForPayload: RoleData[] = user.roles ? user.roles.map((r: any) => ({
      id: r[AUTH_CONFIG.roleTable?.primaryKey || 'id_rol'],
      nombre: r[AUTH_CONFIG.roleTable?.nameField || 'nombre'], 
      descripcion: r[AUTH_CONFIG.roleTable?.descriptionField || 'descripcion'] || null,
    })) : [];


    // 🔧 MEJORADO: Construcción de payload más robusta
    const payload: UserPayload = {
      username: user[AUTH_CONFIG.userTable.usernameField],
      sub: user[AUTH_CONFIG.userTable.primaryKey],
      profile: user.profile ? this.formatProfile(user.profile) : null,
      roles: rolesForPayload,
    };

    const accessToken = this.jwtService.sign(payload, { expiresIn: AUTH_DEFAULTS.JWT_EXPIRES_IN });
    const refreshToken = this.jwtService.sign(
      { sub: payload.sub, username: payload.username }, 
      { expiresIn: AUTH_DEFAULTS.REFRESH_TOKEN_EXPIRES_IN }
    );

    return {
      access_token: accessToken,
      refresh_token: refreshToken,
      user: {
        id: user[AUTH_CONFIG.userTable.primaryKey],
        username: user[AUTH_CONFIG.userTable.usernameField],
        
        profile: payload.profile,
        roles: rolesForPayload,
      },
    };
  }

  
  private formatProfile(profile: any): any {
    return {
      id: profile[AUTH_CONFIG.profileTable.primaryKey],
      paterno: profile['paterno'] || null,
      materno: profile['materno'] || null,
      nombre: profile['nombre'] || null,
      email: profile[AUTH_CONFIG.profileTable.emailField] || null,
    };
  }

  // 🔧 SIMPLIFICADO: Registro básico con configuración manual requerida
  async register(registerDto: RegisterDto): Promise<AuthResponse> {
    try {
      // 1. Verificar si ya existe el usuario
      const users = await this.usuariosService.findAll();
      const existingUser = users.find((u: any) => 
        u[AUTH_CONFIG.userTable.usernameField] === registerDto.username ||
        u[AUTH_CONFIG.userTable.usernameField] === registerDto.email
      );
      
      if (existingUser) {
        throw new BadRequestException('El usuario o email ya existe');
      }

      // 2. Verificar si existe la persona por cédula
      const personas = await this.personasService.findAll();
      const existingPerson = personas.find((p: any) => 
        p.numero_identificacion_personal === registerDto.numero_identificacion_personal
      );

      if (existingPerson) {
        throw new BadRequestException('Ya existe una persona con esa cédula de identidad');
      }

      // 3. Hash de la contraseña
      const hashedPassword = await bcrypt.hash(registerDto.password, AUTH_DEFAULTS.PASSWORD_SALT_ROUNDS);

      // 4. Crear persona primero
      const personaData = {
        nombre: registerDto.nombre,
        paterno: registerDto.paterno,
        materno: registerDto.materno || '',
        numero_identificacion_personal: registerDto.numero_identificacion_personal,
        email: registerDto.email,
        telefono_celular: registerDto.telefono_celular || '',
        fecha_nacimiento: new Date(registerDto.fecha_nacimiento),
        direccion: registerDto.direccion || '',
        id_localidad: registerDto.id_localidad,
        id_emision_cedula: registerDto.id_emision_cedula,
        id_sexo: registerDto.id_sexo,
        id_grupo_sanguineo: registerDto.id_grupo_sanguineo,
        id_estado_civil: registerDto.id_estado_civil,
        estado: AUTH_DEFAULTS.STATUS_ACTIVE,
        fecha_registro: new Date(),
      };

      const persona = await this.personasService.create(personaData);

      // 5. Crear usuario
      const userData = {
        id_persona: persona.id_persona,
        nombre_email: registerDto.username,
        password: hashedPassword,
        tipo: registerDto.tipo,
        fecha: new Date(),
        estado: AUTH_DEFAULTS.STATUS_ACTIVE,
      };

      const user = await this.usuariosService.create(userData);

      // 6. Asignar rol por defecto
      const roleId = registerDto.id_rol || AUTH_DEFAULTS.DEFAULT_ROLE_ID;
      const userRoleData = {
        id_persona: persona.id_persona,
        id_rol: roleId,
        fecha_asignacion: new Date(),
        estado: AUTH_DEFAULTS.STATUS_ACTIVE,
      };

      await this.personasRolesService.create(userRoleData);

      // 7. Login automático
      return this.login({
        username: registerDto.username,
        password: registerDto.password,
      });

    } catch (error) {
      console.error('Error registering user:', error);
      if (error instanceof BadRequestException) {
        throw error;
      }
      throw new BadRequestException('Error al registrar usuario: ' + error.message);
    }
  }


  async refreshToken(refreshToken: string) {
    try {
      const payload = this.jwtService.verify(refreshToken);

      // Revalidar usuario
      const user = await this.validateUser(payload.username, '');
      if (!user) {
        throw new UnauthorizedException('Usuario no válido');
      }

      // Crear roles correctamente estructurados
      const rolesForPayload: RoleData[] = user.roles ? user.roles.map((r: any) => ({
        id: r[AUTH_CONFIG.roleTable?.primaryKey || 'id_rol'],
        nombre: r[AUTH_CONFIG.roleTable?.nameField || 'nombre'],
        descripcion: r[AUTH_CONFIG.roleTable?.descriptionField || 'descripcion'] || null,
      })) : [];

      const newPayload: UserPayload = {
        username: user[AUTH_CONFIG.userTable.usernameField],
        sub: user[AUTH_CONFIG.userTable.primaryKey],
        profile: user.profile ? this.formatProfile(user.profile) : null,
        roles: rolesForPayload, // ✅ CORREGIDO: usar RoleData[]
      };

      const accessToken = this.jwtService.sign(newPayload, { expiresIn: AUTH_DEFAULTS.JWT_EXPIRES_IN });
      return { access_token: accessToken };
    } catch (error) {
      throw new UnauthorizedException('Token de refresco inválido');
    }
  }
}