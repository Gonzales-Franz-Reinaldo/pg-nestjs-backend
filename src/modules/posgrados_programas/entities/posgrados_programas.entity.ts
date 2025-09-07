import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('posgrados_programas')
export class PosgradosProgramas {
  @PrimaryGeneratedColumn()
  id_posgrado_programa: number;

  @Column({ type: 'int', nullable: false })
  id_nivel_academico: number;

  @Column({ type: 'int', nullable: false })
  id_carrera: number;

  @Column({ type: 'int', nullable: true })
  gestion: number | null;

  @Column({ type: 'varchar', nullable: true, length: 100 })
  nombre: string | null;

  @Column({ type: 'int', nullable: false })
  id_modalidad: number;

  @Column({ type: 'date', nullable: true })
  fecha_inicio: Date | null;

  @Column({ type: 'date', nullable: true })
  fecha_fin: Date | null;

  @Column({ type: 'date', nullable: true })
  fecha_inicio_inscrito: Date | null;

  @Column({ type: 'date', nullable: true })
  fecha_fin_inscrito: Date | null;

  @Column({ type: 'int', nullable: true })
  numero_max_cuotas: number | null;

  @Column({ type: 'varchar', nullable: true, length: 500 })
  documento: string | null;

  @Column({ type: 'double precision', nullable: true })
  costo_total: number | null;

  @Column({ type: 'text', nullable: true })
  formato_contrato: string | null;

  @Column({ type: 'text', nullable: true })
  formato_contrato_docente: string | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}