import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('dias')
export class Dias {
  @PrimaryGeneratedColumn()
  id_dia: number;

  @Column({ type: 'int', nullable: true })
  numero: number | null;

  @Column({ type: 'varchar', nullable: true, length: 30 })
  nombre: string | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}