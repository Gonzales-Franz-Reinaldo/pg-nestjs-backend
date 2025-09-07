import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('personas')
export class Personas {
  @PrimaryGeneratedColumn()
  id_persona: number;

  @Column({ type: 'int', nullable: false })
  id_localidad: number;

  @Column({ type: 'varchar', nullable: true, length: 15 })
  numero_identificacion_personal: string | null;

  @Column({ type: 'int', nullable: false })
  id_emision_cedula: number;

  @Column({ type: 'varchar', nullable: false, length: 20 })
  paterno: string;

  @Column({ type: 'varchar', nullable: true, length: 20 })
  materno: string | null;

  @Column({ type: 'varchar', nullable: false, length: 65 })
  nombre: string;

  @Column({ type: 'int', nullable: false })
  id_sexo: number;

  @Column({ type: 'int', nullable: false })
  id_grupo_sanguineo: number;

  @Column({ type: 'date', nullable: true })
  fecha_nacimiento: Date | null;

  @Column({ type: 'varchar', nullable: true, length: 60 })
  direccion: string | null;

  @Column({ type: 'varchar', nullable: true, length: 30 })
  latitud: string | null;

  @Column({ type: 'varchar', nullable: true, length: 30 })
  longitud: string | null;

  @Column({ type: 'varchar', nullable: true, length: 12 })
  telefono_celular: string | null;

  @Column({ type: 'varchar', nullable: true, length: 12 })
  telefono_fijo: string | null;

  @Column({ type: 'varchar', nullable: true, length: 50 })
  zona: string | null;

  @Column({ type: 'int', nullable: false })
  id_estado_civil: number;

  @Column({ type: 'varchar', nullable: true, length: 100 })
  email: string | null;

  @Column({ type: 'varchar', nullable: true, length: 255, default: 'default.jpg' })
  fotografia: string | null;

  @Column({ type: 'varchar', nullable: true, length: 10 })
  abreviacion_titulo: string | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}