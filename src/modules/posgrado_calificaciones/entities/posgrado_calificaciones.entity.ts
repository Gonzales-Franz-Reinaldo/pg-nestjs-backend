import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('posgrado_calificaciones')
export class PosgradoCalificaciones {
  @PrimaryGeneratedColumn()
  id_postgrado_calificacion: number;

  @Column({ type: 'int', nullable: false })
  id_persona_alumno_posgrado: number;

  @Column({ type: 'int', nullable: false })
  id_posgrado_asignacion_docente: number;

  @Column({ type: 'int', nullable: true, default: 0 })
  tipo_programacion: number | null;

  @Column({ type: 'jsonb', nullable: true })
  control_asistencia: any | null;

  @Column({ type: 'jsonb', nullable: true })
  configuracion: any | null;

  @Column({ type: 'double precision', nullable: true, default: 0 })
  calificacion1: number | null;

  @Column({ type: 'double precision', nullable: true, default: 0 })
  calificacion2: number | null;

  @Column({ type: 'double precision', nullable: true, default: 0 })
  calificacion3: number | null;

  @Column({ type: 'double precision', nullable: true, default: 0 })
  calificacion4: number | null;

  @Column({ type: 'double precision', nullable: true, default: 0 })
  calificacion5: number | null;

  @Column({ type: 'double precision', nullable: true, default: 0 })
  calificacion6: number | null;

  @Column({ type: 'double precision', nullable: true, default: 0 })
  calificacion7: number | null;

  @Column({ type: 'double precision', nullable: true, default: 0 })
  calificacion8: number | null;

  @Column({ type: 'double precision', nullable: true, default: 0 })
  calificacion9: number | null;

  @Column({ type: 'double precision', nullable: true, default: 0 })
  calificacion10: number | null;

  @Column({ type: 'double precision', nullable: true, default: 0 })
  calificacion11: number | null;

  @Column({ type: 'double precision', nullable: true, default: 0 })
  calificacion12: number | null;

  @Column({ type: 'double precision', nullable: true, default: 0 })
  calificacion13: number | null;

  @Column({ type: 'double precision', nullable: true, default: 0 })
  calificacion14: number | null;

  @Column({ type: 'double precision', nullable: true, default: 0 })
  calificacion15: number | null;

  @Column({ type: 'double precision', nullable: true, default: 0 })
  calificacion16: number | null;

  @Column({ type: 'double precision', nullable: true, default: 0 })
  calificacion17: number | null;

  @Column({ type: 'double precision', nullable: true, default: 0 })
  calificacion18: number | null;

  @Column({ type: 'double precision', nullable: true, default: 0 })
  calificacion19: number | null;

  @Column({ type: 'double precision', nullable: true, default: 0 })
  calificacion20: number | null;

  @Column({ type: 'double precision', nullable: true, default: 0 })
  nota_final: number | null;

  @Column({ type: 'double precision', nullable: true, default: 0 })
  nota_2da_instancia: number | null;

  @Column({ type: 'double precision', nullable: true, default: 0 })
  nota_examen_mesa: number | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'R' })
  observacion: string | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'N' })
  tipo: string | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}