import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('bloques')
export class Bloques {
  @PrimaryGeneratedColumn()
  id_bloque: number;

  @Column({ type: 'int', nullable: true })
  id_edificio: number | null;

  @Column({ type: 'varchar', nullable: true, length: 70 })
  nombre: string | null;

  @Column({ type: 'varchar', nullable: true, length: 255 })
  imagen: string | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}