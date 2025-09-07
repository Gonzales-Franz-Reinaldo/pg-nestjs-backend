import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('posgrado_asignaciones_docentes')
export class PosgradoAsignacionesDocentes {
  @PrimaryGeneratedColumn()
  id_posgrado_asignacion_docente: number;

  @Column({ type: 'int', nullable: false })
  id_persona_docente: number;

  @Column({ type: 'int', nullable: false })
  id_posgrado_materia: number;

  @Column({ type: 'int', nullable: true, default: 0 })
  id_posgrado_tipo_evaluacion_nota: number | null;

  @Column({ type: 'int', nullable: false })
  id_gestion_periodo: number;

  @Column({ type: 'varchar', nullable: true, length: 3, default: 'N' })
  tipo_calificacion: string | null;

  @Column({ type: 'varchar', nullable: true, length: 3 })
  grupo: string | null;

  @Column({ type: 'int', nullable: true, default: 0 })
  cupo_maximo_estudiante: number | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'N' })
  finaliza_planilla_calificacion: string | null;

  @Column({ type: 'timestamp', nullable: true })
  fecha_limite_examen_final: Date | null;

  @Column({ type: 'timestamp', nullable: true })
  fecha_limite_nota_2da_instancia: Date | null;

  @Column({ type: 'timestamp', nullable: true })
  fecha_limite_nota_examen_mesa: Date | null;

  @Column({ type: 'timestamp', nullable: true })
  fecha_finalizacion_planilla: Date | null;

  @Column({ type: 'varchar', nullable: true, length: 500 })
  hash: string | null;

  @Column({ type: 'varchar', nullable: true, length: 500 })
  codigo_barras: string | null;

  @Column({ type: 'varchar', nullable: true, length: 500 })
  codigo_qr: string | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}