import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('provincias')
export class Provincias {
  @PrimaryGeneratedColumn()
  id_provincia: number;

  @Column({ type: 'int', nullable: false })
  id_departamento: number;

  @Column({ type: 'varchar', nullable: true, length: 40 })
  nombre: string | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}