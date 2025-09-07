import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('posgrado_clases_videos')
export class PosgradoClasesVideos {
  @PrimaryGeneratedColumn()
  id_posgrado_clase_video: number;

  @Column({ type: 'int', nullable: false })
  id_posgrado_asignacion_horario: number;

  @Column({ type: 'varchar', nullable: true, length: 255 })
  clase_link: string | null;

  @Column({ type: 'date', nullable: true })
  clase_fecha: Date | null;

  @Column({ type: 'timestamp', nullable: true })
  clase_hora_inicio: Date | null;

  @Column({ type: 'timestamp', nullable: true })
  clase_hora_fin: Date | null;

  @Column({ type: 'timestamp', nullable: true })
  clase_duracion: Date | null;

  @Column({ type: 'date', nullable: true })
  fecha_registro: Date | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}