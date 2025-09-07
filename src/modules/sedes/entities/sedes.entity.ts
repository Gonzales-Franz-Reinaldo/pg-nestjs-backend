import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('sedes')
export class Sedes {
  @PrimaryGeneratedColumn()
  id_sede: number;

  @Column({ type: 'varchar', nullable: false, length: 35 })
  nombre: string;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}