import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('campus')
export class Campus {
  @PrimaryGeneratedColumn()
  id_campus: number;

  @Column({ type: 'varchar', nullable: true, length: 70 })
  nombre: string | null;

  @Column({ type: 'varchar', nullable: true, length: 255 })
  direccion: string | null;

  @Column({ type: 'varchar', nullable: true, length: 5000 })
  poligono: string | null;

  @Column({ type: 'varchar', nullable: true, length: 30 })
  latitud: string | null;

  @Column({ type: 'varchar', nullable: true, length: 30 })
  longitud: string | null;

  @Column({ type: 'varchar', nullable: true, length: 255 })
  imagen: string | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}