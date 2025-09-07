import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('personas_directores_carreras')
export class PersonasDirectoresCarreras {
  @PrimaryGeneratedColumn()
  id_persona_director_carrera: number;

  @Column({ type: 'int', nullable: false })
  id_carrera: number;

  @Column({ type: 'int', nullable: false })
  id_persona: number;

  @Column({ type: 'date', nullable: true })
  fecha_inicio: Date | null;

  @Column({ type: 'date', nullable: true })
  fecha_fin: Date | null;

  @Column({ type: 'varchar', nullable: true, length: 255 })
  resolucion: string | null;

  @Column({ type: 'varchar', nullable: true, length: 255 })
  firma_digital: string | null;

  @Column({ type: 'varchar', nullable: true, length: 255 })
  observacion: string | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}