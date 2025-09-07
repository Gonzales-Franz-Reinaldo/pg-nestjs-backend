import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('carreras')
export class Carreras {
  @PrimaryGeneratedColumn()
  id_carrera: number;

  @Column({ type: 'int', nullable: false })
  id_facultad: number;

  @Column({ type: 'int', nullable: false })
  id_modalidad: number;

  @Column({ type: 'int', nullable: false })
  id_carrera_nivel_academico: number;

  @Column({ type: 'int', nullable: false })
  id_sede: number;

  @Column({ type: 'varchar', nullable: false, length: 50 })
  nombre: string;

  @Column({ type: 'varchar', nullable: true, length: 50 })
  nombre_abreviado: string | null;

  @Column({ type: 'date', nullable: true })
  fecha_aprobacion_curriculo: Date | null;

  @Column({ type: 'date', nullable: true })
  fecha_creacion: Date | null;

  @Column({ type: 'varchar', nullable: true, length: 255 })
  resolucion: string | null;

  @Column({ type: 'varchar', nullable: true, length: 150 })
  direccion: string | null;

  @Column({ type: 'varchar', nullable: true, length: 50 })
  latitud: string | null;

  @Column({ type: 'varchar', nullable: true, length: 50 })
  longitud: string | null;

  @Column({ type: 'varchar', nullable: true, length: 20 })
  fax: string | null;

  @Column({ type: 'varchar', nullable: true, length: 20 })
  telefono: string | null;

  @Column({ type: 'varchar', nullable: true, length: 100 })
  telefono_interno: string | null;

  @Column({ type: 'varchar', nullable: true, length: 12 })
  casilla: string | null;

  @Column({ type: 'varchar', nullable: true, length: 100 })
  email: string | null;

  @Column({ type: 'varchar', nullable: true, length: 100 })
  sitio_web: string | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}