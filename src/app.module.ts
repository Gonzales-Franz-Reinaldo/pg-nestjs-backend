import { Module, MiddlewareConsumer } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { APP_FILTER, APP_INTERCEPTOR, APP_PIPE } from '@nestjs/core';
import { LoggerMiddleware } from './common/middleware/logger.middleware';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';
import { LoggingInterceptor } from './common/interceptors/logging.interceptor';
import { ValidationPipe } from './common/pipes/validation.pipe';
import { getDatabaseConfig } from './config/database.config';
import { getAppConfig } from './config/app.config';
import { AuthModule } from './auth/auth.module';
import { AmbientesModule } from './modules/ambientes/ambientes.module';
import { AreasModule } from './modules/areas/areas.module';
import { BloquesModule } from './modules/bloques/bloques.module';
import { CampusModule } from './modules/campus/campus.module';
import { CarrerasModule } from './modules/carreras/carreras.module';
import { CarrerasNivelesAcademicosModule } from './modules/carreras_niveles_academicos/carreras_niveles_academicos.module';
import { ConfiguracionesModule } from './modules/configuraciones/configuraciones.module';
import { CuentasCargosConceptosPosgradosModule } from './modules/cuentas_cargos_conceptos_posgrados/cuentas_cargos_conceptos_posgrados.module';
import { CuentasCargosPosgradosModule } from './modules/cuentas_cargos_posgrados/cuentas_cargos_posgrados.module';
import { CuentasCargosPosgradosConceptosModule } from './modules/cuentas_cargos_posgrados_conceptos/cuentas_cargos_posgrados_conceptos.module';
import { CuentasConceptosModule } from './modules/cuentas_conceptos/cuentas_conceptos.module';
import { DepartamentosModule } from './modules/departamentos/departamentos.module';
import { DiasModule } from './modules/dias/dias.module';
import { EdificiosModule } from './modules/edificios/edificios.module';
import { EmisionCedulasModule } from './modules/emision_cedulas/emision_cedulas.module';
import { EstadosCivilesModule } from './modules/estados_civiles/estados_civiles.module';
import { ExtractosBancariosModule } from './modules/extractos_bancarios/extractos_bancarios.module';
import { FacultadesModule } from './modules/facultades/facultades.module';
import { FacultadesEdificiosModule } from './modules/facultades_edificios/facultades_edificios.module';
import { GestionesPeriodosModule } from './modules/gestiones_periodos/gestiones_periodos.module';
import { GruposSanguineosModule } from './modules/grupos_sanguineos/grupos_sanguineos.module';
import { HorasClasesModule } from './modules/horas_clases/horas_clases.module';
import { LocalidadesModule } from './modules/localidades/localidades.module';
import { MenusModule } from './modules/menus/menus.module';
import { MenusPrincipalesModule } from './modules/menus_principales/menus_principales.module';
import { ModalidadesModule } from './modules/modalidades/modalidades.module';
import { ModulosModule } from './modules/modulos/modulos.module';
import { MontosExcedentesModule } from './modules/montos_excedentes/montos_excedentes.module';
import { NivelesAcademicosModule } from './modules/niveles_academicos/niveles_academicos.module';
import { NivelesAcademicosTramitesDocumentosModule } from './modules/niveles_academicos_tramites_documentos/niveles_academicos_tramites_documentos.module';
import { PaisesModule } from './modules/paises/paises.module';
import { PersonasModule } from './modules/personas/personas.module';
import { PersonasAdministrativosModule } from './modules/personas_administrativos/personas_administrativos.module';
import { PersonasAlumnosModule } from './modules/personas_alumnos/personas_alumnos.module';
import { PersonasAlumnosPosgradosModule } from './modules/personas_alumnos_posgrados/personas_alumnos_posgrados.module';
import { PersonasDecanosModule } from './modules/personas_decanos/personas_decanos.module';
import { PersonasDirectoresCarrerasModule } from './modules/personas_directores_carreras/personas_directores_carreras.module';
import { PersonasDirectoresPosgradosModule } from './modules/personas_directores_posgrados/personas_directores_posgrados.module';
import { PersonasDocentesModule } from './modules/personas_docentes/personas_docentes.module';
import { PersonasFacultadesAdministradoresModule } from './modules/personas_facultades_administradores/personas_facultades_administradores.module';
import { PersonasRolesModule } from './modules/personas_roles/personas_roles.module';
import { PisosModule } from './modules/pisos/pisos.module';
import { PisosBloquesModule } from './modules/pisos_bloques/pisos_bloques.module';
import { PosgradoAlumnosDocumentosModule } from './modules/posgrado_alumnos_documentos/posgrado_alumnos_documentos.module';
import { PosgradoAsignacionesDocentesModule } from './modules/posgrado_asignaciones_docentes/posgrado_asignaciones_docentes.module';
import { PosgradoAsignacionesHorariosModule } from './modules/posgrado_asignaciones_horarios/posgrado_asignaciones_horarios.module';
import { PosgradoCalificacionesModule } from './modules/posgrado_calificaciones/posgrado_calificaciones.module';
import { PosgradoClasesVideosModule } from './modules/posgrado_clases_videos/posgrado_clases_videos.module';
import { PosgradoMateriasModule } from './modules/posgrado_materias/posgrado_materias.module';
import { PosgradoNivelesModule } from './modules/posgrado_niveles/posgrado_niveles.module';
import { PosgradoTiposEvaluacionesNotasModule } from './modules/posgrado_tipos_evaluaciones_notas/posgrado_tipos_evaluaciones_notas.module';
import { PosgradosContratosModule } from './modules/posgrados_contratos/posgrados_contratos.module';
import { PosgradosContratosDetallesModule } from './modules/posgrados_contratos_detalles/posgrados_contratos_detalles.module';
import { PosgradosContratosDetallesDesgloseModule } from './modules/posgrados_contratos_detalles_desglose/posgrados_contratos_detalles_desglose.module';
import { PosgradosProgramasModule } from './modules/posgrados_programas/posgrados_programas.module';
import { PosgradosTransaccionesModule } from './modules/posgrados_transacciones/posgrados_transacciones.module';
import { PosgradosTransaccionesDetallesModule } from './modules/posgrados_transacciones_detalles/posgrados_transacciones_detalles.module';
import { PosgradosTransaccionesDetallesDesgloseModule } from './modules/posgrados_transacciones_detalles_desglose/posgrados_transacciones_detalles_desglose.module';
import { ProvinciasModule } from './modules/provincias/provincias.module';
import { RolesModule } from './modules/roles/roles.module';
import { RolesMenusPrincipalesModule } from './modules/roles_menus_principales/roles_menus_principales.module';
import { SedesModule } from './modules/sedes/sedes.module';
import { SexosModule } from './modules/sexos/sexos.module';
import { TiposAmbientesModule } from './modules/tipos_ambientes/tipos_ambientes.module';
import { TiposEvaluacionesNotasModule } from './modules/tipos_evaluaciones_notas/tipos_evaluaciones_notas.module';
import { TiposPersonasModule } from './modules/tipos_personas/tipos_personas.module';
import { TramitesDocumentosModule } from './modules/tramites_documentos/tramites_documentos.module';
import { UniversidadesModule } from './modules/universidades/universidades.module';
import { UsuariosModule } from './modules/usuarios/usuarios.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [getAppConfig],
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: getDatabaseConfig,
      inject: [],
    }),
    AuthModule,
    AmbientesModule,
    AreasModule,
    BloquesModule,
    CampusModule,
    CarrerasModule,
    CarrerasNivelesAcademicosModule,
    ConfiguracionesModule,
    CuentasCargosConceptosPosgradosModule,
    CuentasCargosPosgradosModule,
    CuentasCargosPosgradosConceptosModule,
    CuentasConceptosModule,
    DepartamentosModule,
    DiasModule,
    EdificiosModule,
    EmisionCedulasModule,
    EstadosCivilesModule,
    ExtractosBancariosModule,
    FacultadesModule,
    FacultadesEdificiosModule,
    GestionesPeriodosModule,
    GruposSanguineosModule,
    HorasClasesModule,
    LocalidadesModule,
    MenusModule,
    MenusPrincipalesModule,
    ModalidadesModule,
    ModulosModule,
    MontosExcedentesModule,
    NivelesAcademicosModule,
    NivelesAcademicosTramitesDocumentosModule,
    PaisesModule,
    PersonasModule,
    PersonasAdministrativosModule,
    PersonasAlumnosModule,
    PersonasAlumnosPosgradosModule,
    PersonasDecanosModule,
    PersonasDirectoresCarrerasModule,
    PersonasDirectoresPosgradosModule,
    PersonasDocentesModule,
    PersonasFacultadesAdministradoresModule,
    PersonasRolesModule,
    PisosModule,
    PisosBloquesModule,
    PosgradoAlumnosDocumentosModule,
    PosgradoAsignacionesDocentesModule,
    PosgradoAsignacionesHorariosModule,
    PosgradoCalificacionesModule,
    PosgradoClasesVideosModule,
    PosgradoMateriasModule,
    PosgradoNivelesModule,
    PosgradoTiposEvaluacionesNotasModule,
    PosgradosContratosModule,
    PosgradosContratosDetallesModule,
    PosgradosContratosDetallesDesgloseModule,
    PosgradosProgramasModule,
    PosgradosTransaccionesModule,
    PosgradosTransaccionesDetallesModule,
    PosgradosTransaccionesDetallesDesgloseModule,
    ProvinciasModule,
    RolesModule,
    RolesMenusPrincipalesModule,
    SedesModule,
    SexosModule,
    TiposAmbientesModule,
    TiposEvaluacionesNotasModule,
    TiposPersonasModule,
    TramitesDocumentosModule,
    UniversidadesModule,
    UsuariosModule,
  ],
  providers: [
    {
      provide: APP_FILTER,
      useClass: HttpExceptionFilter,
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: LoggingInterceptor,
    },
    {
      provide: APP_PIPE,
      useClass: ValidationPipe,
    },
  ],
})
export class AppModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes('*');
  }
}