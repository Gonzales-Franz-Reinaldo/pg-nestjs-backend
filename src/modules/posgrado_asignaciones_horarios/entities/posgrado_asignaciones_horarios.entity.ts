import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('posgrado_asignaciones_horarios')
export class PosgradoAsignacionesHorarios {
  @PrimaryGeneratedColumn()
  id_posgrado_asignacion_horario: number;

  @Column({ type: 'int', nullable: false })
  id_posgrado_asignacion_docente: number;

  @Column({ type: 'int', nullable: false })
  id_ambiente: number;

  @Column({ type: 'int', nullable: false })
  id_dia: number;

  @Column({ type: 'int', nullable: false })
  id_hora_clase: number;

  @Column({ type: 'varchar', nullable: true, length: 255 })
  clase_link: string | null;

  @Column({ type: 'varchar', nullable: true, length: 500 })
  clase_descripcion: string | null;

  @Column({ type: 'date', nullable: true })
  fecha_registro: Date | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}