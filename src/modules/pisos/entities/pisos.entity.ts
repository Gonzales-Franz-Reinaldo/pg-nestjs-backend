import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('pisos')
export class Pisos {
  @PrimaryGeneratedColumn()
  id_piso: number;

  @Column({ type: 'int', nullable: true })
  numero: number | null;

  @Column({ type: 'varchar', nullable: true, length: 30 })
  nombre: string | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}