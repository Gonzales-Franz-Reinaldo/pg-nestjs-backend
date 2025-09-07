import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm';

@Entity('departamentos')
export class Departamentos {
  @PrimaryGeneratedColumn()
  id_departamento: number;

  @Column({ type: 'int', nullable: false })
  id_pais: number;

  @Column({ type: 'varchar', nullable: true, length: 30 })
  nombre: string | null;

  @Column({ type: 'varchar', nullable: true, length: 1, default: 'S' })
  estado: string | null;
}