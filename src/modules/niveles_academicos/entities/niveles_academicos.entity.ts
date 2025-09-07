import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('niveles_academicos')
export class NivelesAcademicos {
  @PrimaryGeneratedColumn()
  id_nivel_academico: number;

  @Column({ type: 'varchar', nullable: false, length: 35 })
  nombre: string;

  @Column({ type: 'varchar', nullable: true, length: 350 })
  descripcion: string | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}