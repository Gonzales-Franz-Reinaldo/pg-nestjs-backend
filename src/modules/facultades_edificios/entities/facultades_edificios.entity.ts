import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('facultades_edificios')
export class FacultadesEdificios {
  @PrimaryGeneratedColumn()
  id_facultad_edificio: number;

  @Column({ type: 'int', nullable: true })
  id_facultad: number | null;

  @Column({ type: 'int', nullable: true })
  id_edificio: number | null;

  @Column({ type: 'date', nullable: true })
  fecha_asignacion: Date | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}