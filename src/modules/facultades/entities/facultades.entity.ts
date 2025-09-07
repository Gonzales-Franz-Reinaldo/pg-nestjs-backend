import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('facultades')
export class Facultades {
  @PrimaryGeneratedColumn()
  id_facultad: number;

  @Column({ type: 'int', nullable: false })
  id_area: number;

  @Column({ type: 'varchar', nullable: false, length: 100 })
  nombre: string;

  @Column({ type: 'varchar', nullable: true, length: 50 })
  nombre_abreviado: string | null;

  @Column({ type: 'varchar', nullable: true, length: 100 })
  direccion: string | null;

  @Column({ type: 'varchar', nullable: true, length: 100 })
  telefono: string | null;

  @Column({ type: 'varchar', nullable: true, length: 100 })
  telefono_interno: string | null;

  @Column({ type: 'varchar', nullable: true, length: 20 })
  fax: string | null;

  @Column({ type: 'varchar', nullable: true, length: 100 })
  email: string | null;

  @Column({ type: 'varchar', nullable: true, length: 25 })
  latitud: string | null;

  @Column({ type: 'varchar', nullable: true, length: 25 })
  longitud: string | null;

  @Column({ type: 'date', nullable: true })
  fecha_creacion: Date | null;

  @Column({ type: 'varchar', nullable: true, length: 60 })
  escudo: string | null;

  @Column({ type: 'varchar', nullable: true, length: 60 })
  imagen: string | null;

  @Column({ type: 'varchar', nullable: true, length: 1 })
  estado_virtual: string | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}