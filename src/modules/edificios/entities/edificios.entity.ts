import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('edificios')
export class Edificios {
  @PrimaryGeneratedColumn()
  id_edificio: number;

  @Column({ type: 'int', nullable: true })
  id_campus: number | null;

  @Column({ type: 'varchar', nullable: true, length: 70 })
  nombre: string | null;

  @Column({ type: 'varchar', nullable: true, length: 90 })
  direccion: string | null;

  @Column({ type: 'varchar', nullable: true, length: 30 })
  latitud: string | null;

  @Column({ type: 'varchar', nullable: true, length: 30 })
  longitud: string | null;

  @Column({ type: 'varchar', nullable: true, length: 255 })
  imagen: string | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}