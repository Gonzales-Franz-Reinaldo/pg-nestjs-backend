import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('carreras_niveles_academicos')
export class CarrerasNivelesAcademicos {
  @PrimaryGeneratedColumn()
  id_carrera_nivel_academico: number;

  @Column({ type: 'varchar', nullable: true, length: 35 })
  nombre: string | null;

  @Column({ type: 'varchar', nullable: true, length: 350 })
  descripcion: string | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}