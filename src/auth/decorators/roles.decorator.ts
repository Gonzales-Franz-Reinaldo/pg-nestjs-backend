import { SetMetadata } from '@nestjs/common';


export const ROLES_KEY = 'roles';

export const Roles = (...roles: string[]) => SetMetadata(ROLES_KEY, roles);

// 🔧 Roles disponibles en el sistema según la base de datos
export enum UserRoles {
    SUPER_ADMINISTRADOR = 'Super Administrador',
    DIRECTOR_POSTGRADO = 'Director de Postgrado',
    ADMINISTRADOR_FACULTAD = 'Administrador de Facultad',
    DOCENTE = 'Docente',
    SECRETARIA_ACADEMICA = 'Secretaria Académica',
    TESORERO = 'Tesorero',
    DECANO = 'Decano',
    ESTUDIANTE = 'Estudiante',
    BIBLIOTECARIO = 'Bibliotecario',
    COORDINADOR_ACADEMICO = 'Coordinador Académico',
    ADMINISTRADOR = 'Administrador',
    USUARIO = 'Usuario',
}

// 🔧 Decoradores específicos para mayor facilidad de uso
export const RequiresSuperAdmin = () => Roles(UserRoles.SUPER_ADMINISTRADOR);

export const RequiresAdmin = () => Roles(
    UserRoles.ADMINISTRADOR,
    UserRoles.SUPER_ADMINISTRADOR,
);

export const RequiresDecano = () => Roles(
    UserRoles.DECANO,
    UserRoles.ADMINISTRADOR,
    UserRoles.SUPER_ADMINISTRADOR,
);

export const RequiresDocente = () => Roles(
    UserRoles.DOCENTE,
    UserRoles.DECANO,
    UserRoles.ADMINISTRADOR,
    UserRoles.SUPER_ADMINISTRADOR,
);

export const RequiresEstudiante = () => Roles(
    UserRoles.ESTUDIANTE,
    UserRoles.DOCENTE,
    UserRoles.DECANO,
    UserRoles.ADMINISTRADOR,
    UserRoles.SUPER_ADMINISTRADOR,
);

// Puedes añadir más decoradores según necesites
export const RequiresDirectorPostgrado = () => Roles(
    UserRoles.DIRECTOR_POSTGRADO,
    UserRoles.SUPER_ADMINISTRADOR,
);

export const RequiresSecretariaAcademica = () => Roles(
    UserRoles.SECRETARIA_ACADEMICA,
    UserRoles.SUPER_ADMINISTRADOR,
);