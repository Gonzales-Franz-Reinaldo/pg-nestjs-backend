import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('sexos')
export class Sexos {
  @PrimaryGeneratedColumn()
  id_sexo: number;

  @Column({ type: 'varchar', nullable: false, length: 15 })
  nombre: string;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}