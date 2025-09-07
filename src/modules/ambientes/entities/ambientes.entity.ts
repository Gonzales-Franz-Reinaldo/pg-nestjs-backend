import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('ambientes')
export class Ambientes {
  @PrimaryGeneratedColumn()
  id_ambiente: number;

  @Column({ type: 'int', nullable: true })
  id_piso_bloque: number | null;

  @Column({ type: 'int', nullable: true })
  id_tipo_ambiente: number | null;

  @Column({ type: 'varchar', nullable: true, length: 30 })
  nombre: string | null;

  @Column({ type: 'varchar', nullable: true, length: 30 })
  codigo: string | null;

  @Column({ type: 'int', nullable: true })
  capacidad: number | null;

  @Column({ type: 'double precision', nullable: true })
  metro_cuadrado: number | null;

  @Column({ type: 'varchar', nullable: true, length: 255 })
  imagen_exterior: string | null;

  @Column({ type: 'varchar', nullable: true, length: 255 })
  imagen_interior: string | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}